import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

export const loginAdmin = createAsyncThunk(
  'auth/loginAdmin',
  async ({ email, password }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'POST',
          path: '/api/v1/auth/login',
          body: { email, password },
          skipAuthRefresh: true,
        },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const initializeAdminSession = createAsyncThunk(
  'auth/initializeAdminSession',
  async (_, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'POST',
          path: '/api/v1/auth/refresh',
          skipAuthRefresh: true,
        },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const auth = getState()?.auth;
      return !auth?.initialized && !auth?.loading && !auth?.accessToken;
    },
  }
);

export const fetchCurrentAdmin = createAsyncThunk(
  'auth/fetchCurrentAdmin',
  async (_, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'GET',
          path: '/api/v1/auth/me',
        },
        thunkApi
      );
      return response.data.admin;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const logoutAdmin = createAsyncThunk(
  'auth/logoutAdmin',
  async (_, thunkApi) => {
    try {
      await reduxApiRequest(
        {
          method: 'POST',
          path: '/api/v1/auth/logout',
          skipAuthRefresh: true,
        },
        thunkApi
      );
      return true;
    } catch {
      return true;
    }
  }
);

export const changeAdminPassword = createAsyncThunk(
  'auth/changeAdminPassword',
  async ({ currentPassword, newPassword }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'PUT',
          path: '/api/v1/auth/change-password',
          body: { currentPassword, newPassword },
        },
        thunkApi
      );
      return response.message;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

const initialState = {
  admin: null,
  accessToken: null,
  csrfToken: null,
  isAuthenticated: false,
  initialized: false,
  loading: false,
  passwordLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sessionRefreshed(state, action) {
      state.accessToken = action.payload.accessToken;
      state.csrfToken = action.payload.csrfToken || state.csrfToken;
      if (action.payload.admin) {
        state.admin = action.payload.admin;
      }
      state.isAuthenticated = true;
      state.initialized = true;
    },
    sessionCleared(state) {
      state.admin = null;
      state.accessToken = null;
      state.csrfToken = null;
      state.isAuthenticated = false;
      state.initialized = true;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = action.payload.admin;
        state.accessToken = action.payload.accessToken;
        state.csrfToken = action.payload.csrfToken;
        state.isAuthenticated = true;
        state.initialized = true;
        state.error = null;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
      })
      .addCase(initializeAdminSession.pending, (state) => {
        state.loading = true;
      })
      .addCase(initializeAdminSession.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = action.payload.admin;
        state.accessToken = action.payload.accessToken;
        state.csrfToken = action.payload.csrfToken;
        state.isAuthenticated = true;
        state.initialized = true;
      })
      .addCase(initializeAdminSession.rejected, (state) => {
        state.loading = false;
        state.admin = null;
        state.accessToken = null;
        state.csrfToken = null;
        state.isAuthenticated = false;
        state.initialized = true;
      })
      .addCase(fetchCurrentAdmin.fulfilled, (state, action) => {
        state.admin = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(logoutAdmin.fulfilled, (state) => {
        state.admin = null;
        state.accessToken = null;
        state.csrfToken = null;
        state.isAuthenticated = false;
        state.initialized = true;
        state.error = null;
      })
      .addCase(changeAdminPassword.pending, (state) => {
        state.passwordLoading = true;
        state.error = null;
      })
      .addCase(changeAdminPassword.fulfilled, (state) => {
        state.passwordLoading = false;
        state.admin = null;
        state.accessToken = null;
        state.csrfToken = null;
        state.isAuthenticated = false;
      })
      .addCase(changeAdminPassword.rejected, (state, action) => {
        state.passwordLoading = false;
        state.error = action.payload?.message || 'Password update failed';
      });
  },
});

export const { sessionRefreshed, sessionCleared, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
