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

async function performRawFetch({ method = 'GET', path, body, query, accessToken, csrfToken }) {
  const headers = {
    Accept: 'application/json',
  };

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  if (body !== undefined && !isFormData) {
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
    body: body !== undefined ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  return { response, payload };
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

  const firstAttempt = await performRawFetch({
    method,
    path,
    body,
    query,
    accessToken: authState.accessToken,
    csrfToken: authState.csrfToken,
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
      if (!activeRefreshPromise) {
        activeRefreshPromise = performRawFetch({
          method: 'POST',
          path: '/api/v1/auth/refresh',
          csrfToken: authState.csrfToken,
        }).finally(() => {
          activeRefreshPromise = null;
        });
      }

      const refreshResult = await activeRefreshPromise;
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
