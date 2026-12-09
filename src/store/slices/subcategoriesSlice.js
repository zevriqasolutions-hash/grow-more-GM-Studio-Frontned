import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

export const fetchSubcategories = createAsyncThunk(
  'subcategories/fetchSubcategories',
  async (params = {}, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/subcategories', query: params },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const createSubcategory = createAsyncThunk(
  'subcategories/createSubcategory',
  async (payload, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'POST', path: '/api/v1/subcategories', body: payload },
        thunkApi
      );
      return response.data.subcategory;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const updateSubcategory = createAsyncThunk(
  'subcategories/updateSubcategory',
  async ({ id, updates }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'PUT', path: `/api/v1/subcategories/${id}`, body: updates },
        thunkApi
      );
      return response.data.subcategory;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const updateSubcategoryStatus = createAsyncThunk(
  'subcategories/updateSubcategoryStatus',
  async ({ id, status }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'PATCH', path: `/api/v1/subcategories/${id}/status`, body: { status } },
        thunkApi
      );
      return response.data.subcategory;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const deleteSubcategory = createAsyncThunk(
  'subcategories/deleteSubcategory',
  async (id, thunkApi) => {
    try {
      await reduxApiRequest(
        { method: 'DELETE', path: `/api/v1/subcategories/${id}` },
        thunkApi
      );
      return id;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

const subcategoriesSlice = createSlice({
  name: 'subcategories',
  initialState: {
    items: [],
    pagination: { page: 1, limit: 50, total: 0, totalPages: 1 },
    loading: false,
    saving: false,
    error: null,
  },
  reducers: {
    clearSubcategoriesError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubcategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubcategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.subcategories;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchSubcategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load subcategories';
      })
      .addCase(createSubcategory.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(createSubcategory.fulfilled, (state, action) => {
        state.saving = false;
        state.items.push(action.payload);
      })
      .addCase(createSubcategory.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to create subcategory';
      })
      .addCase(updateSubcategory.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(updateSubcategory.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.items.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateSubcategory.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to update subcategory';
      })
      .addCase(updateSubcategoryStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateSubcategoryStatus.rejected, (state, action) => {
        state.error = action.payload?.message || 'Failed to update subcategory status';
      })
      .addCase(deleteSubcategory.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(deleteSubcategory.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((s) => s.id !== action.payload);
      })
      .addCase(deleteSubcategory.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to delete subcategory';
      });
  },
});

export const { clearSubcategoriesError } = subcategoriesSlice.actions;
export default subcategoriesSlice.reducer;
