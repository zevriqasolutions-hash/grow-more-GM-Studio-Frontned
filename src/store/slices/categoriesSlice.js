import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (params = {}, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/categories', query: params },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    items: [],
    pagination: { page: 1, limit: 50, total: 0, totalPages: 1 },
    loading: false,
    error: null,
  },
  reducers: {
    clearCategoriesError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.categories;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load categories';
      });
  },
});

export const { clearCategoriesError } = categoriesSlice.actions;
export default categoriesSlice.reducer;
