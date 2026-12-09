import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

function buildContentRequestBody({ mediaFile, thumbnailFile, ...fields }) {
  if (!mediaFile && !thumbnailFile) {
    return fields;
  }

  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined) continue;
    if (value === null) {
      formData.append(key, '');
    } else if (typeof value === 'object') {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  }

  if (mediaFile) {
    formData.append('media', mediaFile);
  }
  if (thumbnailFile) {
    formData.append('thumbnail', thumbnailFile);
  }

  return formData;
}

export const fetchContentItems = createAsyncThunk(
  'contentItems/fetchContentItems',
  async (params = {}, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/content-items', query: params },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const createContentItem = createAsyncThunk(
  'contentItems/createContentItem',
  async (payload, thunkApi) => {
    try {
      const body = buildContentRequestBody(payload);
      const response = await reduxApiRequest(
        { method: 'POST', path: '/api/v1/content-items', body },
        thunkApi
      );
      return response.data.item;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const updateContentItem = createAsyncThunk(
  'contentItems/updateContentItem',
  async ({ id, updates }, thunkApi) => {
    try {
      const body = buildContentRequestBody(updates);
      const response = await reduxApiRequest(
        { method: 'PUT', path: `/api/v1/content-items/${id}`, body },
        thunkApi
      );
      return response.data.item;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const updateContentItemStatus = createAsyncThunk(
  'contentItems/updateContentItemStatus',
  async ({ id, status }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'PATCH', path: `/api/v1/content-items/${id}/status`, body: { status } },
        thunkApi
      );
      return response.data.item;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const deleteContentItem = createAsyncThunk(
  'contentItems/deleteContentItem',
  async (id, thunkApi) => {
    try {
      await reduxApiRequest(
        { method: 'DELETE', path: `/api/v1/content-items/${id}` },
        thunkApi
      );
      return id;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

const contentItemsSlice = createSlice({
  name: 'contentItems',
  initialState: {
    items: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 1 },
    loading: false,
    saving: false,
    error: null,
  },
  reducers: {
    clearContentItemsError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContentItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContentItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchContentItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load content items';
      })
      .addCase(createContentItem.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(createContentItem.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createContentItem.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to create content item';
      })
      .addCase(updateContentItem.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(updateContentItem.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateContentItem.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to update content item';
      })
      .addCase(updateContentItemStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteContentItem.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(deleteContentItem.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((i) => i.id !== action.payload);
      })
      .addCase(deleteContentItem.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to delete content item';
      });
  },
});

export const { clearContentItemsError } = contentItemsSlice.actions;
export default contentItemsSlice.reducer;
