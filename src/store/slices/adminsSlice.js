import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

export const fetchAdminUsers = createAsyncThunk(
  'admins/fetchAdminUsers',
  async (params = {}, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/admin', query: params },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const createAdminUser = createAsyncThunk(
  'admins/createAdminUser',
  async (payload, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'POST', path: '/api/v1/admin', body: payload },
        thunkApi
      );
      return response.data.admin;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const updateAdminUser = createAsyncThunk(
  'admins/updateAdminUser',
  async ({ id, updates }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'PUT', path: `/api/v1/admin/${id}`, body: updates },
        thunkApi
      );
      return response.data.admin;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const updateAdminUserStatus = createAsyncThunk(
  'admins/updateAdminUserStatus',
  async ({ id, status }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'PATCH', path: `/api/v1/admin/${id}/status`, body: { status } },
        thunkApi
      );
      return response.data.admin;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const deleteAdminUser = createAsyncThunk(
  'admins/deleteAdminUser',
  async (id, thunkApi) => {
    try {
      await reduxApiRequest(
        { method: 'DELETE', path: `/api/v1/admin/${id}` },
        thunkApi
      );
      return id;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

const adminsSlice = createSlice({
  name: 'admins',
  initialState: {
    items: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 1 },
    loading: false,
    saving: false,
    error: null,
  },
  reducers: {
    clearAdminsError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.admins;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAdminUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load admin users';
      })
      .addCase(createAdminUser.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(createAdminUser.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createAdminUser.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to create admin';
      })
      .addCase(updateAdminUser.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(updateAdminUser.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.items.findIndex((a) => a.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateAdminUser.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to update admin';
      })
      .addCase(updateAdminUserStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((a) => a.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteAdminUser.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(deleteAdminUser.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((a) => a.id !== action.payload);
      })
      .addCase(deleteAdminUser.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to delete admin';
      });
  },
});

export const { clearAdminsError } = adminsSlice.actions;
export default adminsSlice.reducer;
