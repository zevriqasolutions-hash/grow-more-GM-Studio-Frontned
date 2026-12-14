import {
  finishSaveProgress,
  startSaveProgress,
  updateSaveProgress,
} from './slices/saveProgressSlice';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

let activeRefreshPromise = null;

function readCookie(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}

function buildUrl(path, query) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;
  if (!query || typeof query !== 'object') return url;

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `${url}?${qs}` : url;
}

function buildErrorObject(response, payload) {
  const errors = Array.isArray(payload?.errors) ? payload.errors : [];
  const baseMessage =
    payload?.message ||
    `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`;

  const detail = errors
    .map((item) => (item?.field ? `${item.field}: ${item.message}` : item?.message))
    .filter(Boolean)
    .join(' | ');

  return {
    statusCode: response.status,
    message: detail ? `${baseMessage} — ${detail}` : baseMessage,
    errors,
  };
}

function generateProgressId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `up-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function performFormDataXhr({
  method = 'POST',
  path,
  body,
  query,
  accessToken,
  csrfToken,
  progressId,
  onProgress,
}) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, buildUrl(path, query), true);
    xhr.withCredentials = true;
    xhr.setRequestHeader('Accept', 'application/json');

    if (progressId) {
      xhr.setRequestHeader('X-Upload-Progress-Id', progressId);
    }
    if (accessToken) {
      xhr.setRequestHeader('Authorization', `Bearer ${accessToken}`);
    }
    const resolvedCsrf = csrfToken || readCookie('csrfToken');
    if (resolvedCsrf) {
      xhr.setRequestHeader('X-CSRF-Token', resolvedCsrf);
    }

    if (xhr.upload && typeof onProgress === 'function') {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && event.total > 0) {
          // Local request bytes map to 0%..25%; backend -> Cloudinary streams 25%..100%.
          const clientPercent = Math.min(25, Math.round((event.loaded / event.total) * 25));
          onProgress(clientPercent, event.loaded >= event.total);
        }
      };
      xhr.upload.onload = () => {
        onProgress(25, true);
      };
    }

    xhr.onload = () => {
      let payload = null;
      try {
        payload = JSON.parse(xhr.responseText || 'null');
      } catch {
        payload = null;
      }
      resolve({
        response: {
          ok: xhr.status >= 200 && xhr.status < 300,
          status: xhr.status,
        },
        payload,
      });
    };

    xhr.onerror = () => {
      reject(new Error('Network error while uploading data'));
    };

    xhr.send(body);
  });
}

async function performRawFetch({
  method = 'GET',
  path,
  body,
  query,
  accessToken,
  csrfToken,
  progressId,
  onProgress,
}) {
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  if (isFormData) {
    return performFormDataXhr({
      method,
      path,
      body,
      query,
      accessToken,
      csrfToken,
      progressId,
      onProgress,
    });
  }

  const headers = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  const resolvedCsrf = csrfToken || readCookie('csrfToken');
  if (resolvedCsrf) {
    headers['X-CSRF-Token'] = resolvedCsrf;
  }

  const response = await fetch(buildUrl(path, query), {
    method,
    headers,
    credentials: 'include',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  return { response, payload };
}

function shouldTrackProgress(method, path) {
  const normalizedMethod = String(method || 'GET').toUpperCase();
  if (normalizedMethod === 'GET' || normalizedMethod === 'HEAD') return false;
  if (
    path.startsWith('/api/v1/public') ||
    path.includes('/auth/refresh') ||
    path.includes('/auth/logout') ||
    path.includes('/auth/login')
  ) {
    return false;
  }
  return true;
}

/**
 * Executes an API call exclusively through Redux thunks, automatically
 * performing single-flight refresh token rotation on 401 responses.
 */
export async function reduxApiRequest(
  { method = 'GET', path, body, query, skipAuthRefresh = false },
  thunkApi
) {
  const state = thunkApi?.getState ? thunkApi.getState() : {};
  const authState = state?.auth || {};
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const trackProgress = Boolean(thunkApi?.dispatch && shouldTrackProgress(method, path));
  const progressId = trackProgress && isFormData ? generateProgressId() : null;

  if (trackProgress) {
    thunkApi.dispatch(
      startSaveProgress({
        hasMedia: isFormData,
        label: isFormData ? 'Sending media...' : 'Saving changes...',
      })
    );
  }

  let pollTimer = null;
  let pollInFlight = false;
  let stopped = false;

  const stopProgressPolling = () => {
    stopped = true;
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  };

  const pollServerProgress = async () => {
    if (stopped || !progressId || pollInFlight) return;
    pollInFlight = true;
    try {
      const latestToken = thunkApi?.getState ? thunkApi.getState()?.auth?.accessToken : authState.accessToken;
      const res = await performRawFetch({
        method: 'GET',
        path: `/api/v1/media/progress/${encodeURIComponent(progressId)}`,
        accessToken: latestToken,
      });
      if (!stopped && res.response.ok && res.payload?.data) {
        const { percent, label } = res.payload.data;
        thunkApi.dispatch(updateSaveProgress({ percent, label }));
      }
    } catch {
      // Ignore transient polling hiccups while main upload continues
    } finally {
      pollInFlight = false;
    }
  };

  const handleUploadProgress = trackProgress
    ? (clientPercent, finishedSendingToBackend) => {
        thunkApi.dispatch(
          updateSaveProgress({
            percent: clientPercent,
            label: finishedSendingToBackend
              ? 'Uploading to Cloudinary...'
              : 'Sending media...',
          })
        );
        if (finishedSendingToBackend && progressId && !pollTimer && !stopped) {
          pollServerProgress();
          pollTimer = setInterval(pollServerProgress, 350);
        }
      }
    : undefined;

  const runSingleFlightRefresh = (csrfToken) => {
    if (!activeRefreshPromise) {
      activeRefreshPromise = performRawFetch({
        method: 'POST',
        path: '/api/v1/auth/refresh',
        csrfToken,
      }).finally(() => {
        activeRefreshPromise = null;
      });
    }
    return activeRefreshPromise;
  };

  try {
    const firstAttempt =
      method === 'POST' && path === '/api/v1/auth/refresh'
        ? await runSingleFlightRefresh(authState.csrfToken)
        : await performRawFetch({
            method,
            path,
            body,
            query,
            accessToken: authState.accessToken,
            csrfToken: authState.csrfToken,
            progressId,
            onProgress: handleUploadProgress,
          });

    if (firstAttempt.response.ok) {
      return firstAttempt.payload;
    }

    if (
      firstAttempt.response.status === 401 &&
      !skipAuthRefresh &&
      thunkApi?.dispatch
    ) {
      try {
        const refreshResult = await runSingleFlightRefresh(authState.csrfToken);
        if (refreshResult.response.ok && refreshResult.payload?.data?.accessToken) {
          const { accessToken, csrfToken, admin } = refreshResult.payload.data;
          thunkApi.dispatch({
            type: 'auth/sessionRefreshed',
            payload: { accessToken, csrfToken, admin },
          });

          const retryAttempt = await performRawFetch({
            method,
            path,
            body,
            query,
            accessToken,
            csrfToken,
            progressId,
            onProgress: handleUploadProgress,
          });

          if (retryAttempt.response.ok) {
            return retryAttempt.payload;
          }

          throw buildErrorObject(retryAttempt.response, retryAttempt.payload);
        }

        thunkApi.dispatch({ type: 'auth/sessionCleared' });
      } catch (err) {
        if (err?.statusCode) {
          throw err;
        }
        thunkApi.dispatch({ type: 'auth/sessionCleared' });
      }
    }

    throw buildErrorObject(firstAttempt.response, firstAttempt.payload);
  } finally {
    stopProgressPolling();
    if (trackProgress) {
      thunkApi.dispatch(finishSaveProgress());
    }
  }
}

export function extractApiError(error) {
  if (!error) {
    return { statusCode: 500, message: 'Unexpected network error', errors: [] };
  }
  if (typeof error === 'string') {
    return { statusCode: 500, message: error, errors: [] };
  }
  const errors = Array.isArray(error.errors) ? error.errors : [];
  const baseMessage = error.message || 'Operation failed';
  return {
    statusCode: error.statusCode || 500,
    message: baseMessage,
    errors,
  };
}
