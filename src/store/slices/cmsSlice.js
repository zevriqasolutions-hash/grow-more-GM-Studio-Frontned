import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

export const fetchCmsOverview = createAsyncThunk(
  'cms/fetchCmsOverview',
  async (_, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/cms/overview' },
        thunkApi
      );
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const fetchCmsPages = createAsyncThunk(
  'cms/fetchCmsPages',
  async (params = {}, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/cms/pages', query: params },
        thunkApi
      );
      return response.data.pages;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

function buildCmsPageRequestBody(payload) {
  const { bannerVideo, aboutImage, contactImage, ...fields } = payload;
  if (!bannerVideo && !aboutImage && !contactImage) {
    return fields;
  }

  const formData = new FormData();
  formData.append('title', fields.title || '');
  formData.append('slug', fields.slug || '/');
  formData.append('theme', fields.theme || 'dark');
  formData.append('status', fields.status || 'published');
  if (fields.seoTitle !== undefined && fields.seoTitle !== null) {
    formData.append('seoTitle', fields.seoTitle);
  }
  if (fields.seoDescription !== undefined && fields.seoDescription !== null) {
    formData.append('seoDescription', fields.seoDescription);
  }
  formData.append('content', JSON.stringify(fields.content || {}));
  if (fields.bannerVideoAlt !== undefined) {
    formData.append('bannerVideoAlt', fields.bannerVideoAlt || '');
  }
  if (fields.aboutImageAlt !== undefined) {
    formData.append('aboutImageAlt', fields.aboutImageAlt || '');
  }
  if (fields.contactImageAlt !== undefined) {
    formData.append('contactImageAlt', fields.contactImageAlt || '');
  }
  if (bannerVideo) {
    formData.append('bannerVideo', bannerVideo);
  }
  if (aboutImage) {
    formData.append('aboutImage', aboutImage);
  }
  if (contactImage) {
    formData.append('contactImage', contactImage);
  }
  return formData;
}

export const saveCmsPage = createAsyncThunk(
  'cms/saveCmsPage',
  async ({ pageKey, payload }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'PUT',
          path: `/api/v1/cms/pages/${pageKey}`,
          body: buildCmsPageRequestBody(payload),
        },
        thunkApi
      );
      return response.data.page;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const deleteCmsPage = createAsyncThunk(
  'cms/deleteCmsPage',
  async (pageKey, thunkApi) => {
    try {
      await reduxApiRequest(
        { method: 'DELETE', path: `/api/v1/cms/pages/${pageKey}` },
        thunkApi
      );
      return pageKey;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const fetchSiteSettings = createAsyncThunk(
  'cms/fetchSiteSettings',
  async (_, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'GET', path: '/api/v1/cms/settings' },
        thunkApi
      );
      return response.data.settings;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

export const saveSiteSetting = createAsyncThunk(
  'cms/saveSiteSetting',
  async ({ settingKey, payload }, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        { method: 'PUT', path: `/api/v1/cms/settings/${settingKey}`, body: payload },
        thunkApi
      );
      return response.data.setting;
    } catch (error) {
      return thunkApi.rejectWithValue(extractApiError(error));
    }
  }
);

const cmsSlice = createSlice({
  name: 'cms',
  initialState: {
    overview: { stats: null, recentLogs: [] },
    pages: [],
    settings: [],
    loading: false,
    saving: false,
    error: null,
  },
  reducers: {
    clearCmsError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCmsOverview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCmsOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.overview = action.payload;
      })
      .addCase(fetchCmsOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load dashboard overview';
      })
      .addCase(fetchCmsPages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCmsPages.fulfilled, (state, action) => {
        state.loading = false;
        state.pages = action.payload;
      })
      .addCase(fetchCmsPages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load CMS pages';
      })
      .addCase(saveCmsPage.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(saveCmsPage.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.pages.findIndex((p) => p.pageKey === action.payload.pageKey);
        if (idx !== -1) {
          state.pages[idx] = action.payload;
        } else {
          state.pages.push(action.payload);
        }
      })
      .addCase(saveCmsPage.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to save CMS page';
      })
      .addCase(deleteCmsPage.fulfilled, (state, action) => {
        state.pages = state.pages.filter((p) => p.pageKey !== action.payload);
      })
      .addCase(fetchSiteSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSiteSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload;
      })
      .addCase(fetchSiteSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to load site settings';
      })
      .addCase(saveSiteSetting.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(saveSiteSetting.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.settings.findIndex((s) => s.settingKey === action.payload.settingKey);
        if (idx !== -1) {
          state.settings[idx] = action.payload;
        } else {
          state.settings.push(action.payload);
        }
      })
      .addCase(saveSiteSetting.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Failed to save site setting';
      });
  },
});

export const { clearCmsError } = cmsSlice.actions;
export default cmsSlice.reducer;
