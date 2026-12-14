import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { extractApiError, reduxApiRequest } from '../apiClient';

export const fetchPublicSiteData = createAsyncThunk(
  'publicCatalog/fetchPublicSiteData',
  async (_, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'GET',
          path: '/api/v1/public/site',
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
      const site = getState()?.publicCatalog?.site;
      return !site?.loading && !site?.loaded && !site?.error;
    },
  }
);

export const fetchPublicHomeData = createAsyncThunk(
  'publicCatalog/fetchPublicHomeData',
  async (_, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'GET',
          path: '/api/v1/public/home',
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
      const home = getState()?.publicCatalog?.home;
      return !home?.loading && !home?.loaded && !home?.error;
    },
  }
);

export const fetchPublicCmsPage = createAsyncThunk(
  'publicCatalog/fetchPublicCmsPage',
  async (pageKey, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'GET',
          path: `/api/v1/public/pages/${encodeURIComponent(pageKey)}`,
          skipAuthRefresh: true,
        },
        thunkApi
      );
      return { pageKey, ...response.data };
    } catch (error) {
      return thunkApi.rejectWithValue({ pageKey, ...extractApiError(error) });
    }
  },
  {
    condition: (pageKey, { getState }) => {
      const entry = getState()?.publicCatalog?.pagesByKey?.[pageKey];
      return !entry?.loading && !entry?.loaded && !entry?.error;
    },
  }
);

export const fetchPublicCategoryBySlug = createAsyncThunk(
  'publicCatalog/fetchPublicCategoryBySlug',
  async (slug, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'GET',
          path: `/api/v1/public/categories/${encodeURIComponent(slug)}`,
          skipAuthRefresh: true,
        },
        thunkApi
      );
      return { slug, ...response.data };
    } catch (error) {
      return thunkApi.rejectWithValue({ slug, ...extractApiError(error) });
    }
  },
  {
    condition: (slug, { getState }) => {
      const entry = getState()?.publicCatalog?.byCategorySlug?.[slug];
      return !entry?.loading && !entry?.loaded && !entry?.error;
    },
  }
);

export const fetchPublicItemBySlug = createAsyncThunk(
  'publicCatalog/fetchPublicItemBySlug',
  async (slug, thunkApi) => {
    try {
      const response = await reduxApiRequest(
        {
          method: 'GET',
          path: `/api/v1/public/items/${encodeURIComponent(slug)}`,
          skipAuthRefresh: true,
        },
        thunkApi
      );
      return { slug, ...response.data };
    } catch (error) {
      return thunkApi.rejectWithValue({ slug, ...extractApiError(error) });
    }
  },
  {
    condition: (slug, { getState }) => {
      const detail = getState()?.publicCatalog?.itemDetail;
      if (detail?.slug !== slug) return true;
      return !detail?.loading && !detail?.item && !detail?.error;
    },
  }
);

const publicCatalogSlice = createSlice({
  name: 'publicCatalog',
  initialState: {
    site: {
      siteInfo: null,
      navigation: [],
      categories: [],
      loading: false,
      loaded: false,
      error: null,
    },
    home: {
      page: null,
      featuredItems: [],
      loading: false,
      loaded: false,
      error: null,
    },
    pagesByKey: {},
    byCategorySlug: {},
    itemDetail: {
      slug: null,
      item: null,
      nextItem: null,
      loading: false,
      error: null,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicSiteData.pending, (state) => {
        state.site.loading = true;
        state.site.error = null;
      })
      .addCase(fetchPublicSiteData.fulfilled, (state, action) => {
        state.site = {
          siteInfo: action.payload?.siteInfo || null,
          navigation: action.payload?.navigation || [],
          categories: action.payload?.categories || [],
          loading: false,
          loaded: true,
          error: null,
        };
      })
      .addCase(fetchPublicSiteData.rejected, (state, action) => {
        state.site.loading = false;
        state.site.error = action.payload?.message || 'Failed to load site configuration';
      })
      .addCase(fetchPublicHomeData.pending, (state) => {
        state.home.loading = true;
        state.home.error = null;
      })
      .addCase(fetchPublicHomeData.fulfilled, (state, action) => {
        state.home = {
          page: action.payload?.page || null,
          featuredItems: action.payload?.featuredItems || [],
          loading: false,
          loaded: true,
          error: null,
        };
      })
      .addCase(fetchPublicHomeData.rejected, (state, action) => {
        state.home.loading = false;
        state.home.error = action.payload?.message || 'Failed to load home page data';
      })
      .addCase(fetchPublicCmsPage.pending, (state, action) => {
        const pageKey = action.meta.arg;
        state.pagesByKey[pageKey] = {
          ...(state.pagesByKey[pageKey] || { page: null, loaded: false }),
          loading: true,
          error: null,
        };
      })
      .addCase(fetchPublicCmsPage.fulfilled, (state, action) => {
        const { pageKey, page } = action.payload;
        state.pagesByKey[pageKey] = {
          page: page || null,
          loading: false,
          loaded: true,
          error: null,
        };
      })
      .addCase(fetchPublicCmsPage.rejected, (state, action) => {
        const pageKey = action.meta.arg;
        state.pagesByKey[pageKey] = {
          ...(state.pagesByKey[pageKey] || { page: null, loaded: false }),
          loading: false,
          error: action.payload?.message || 'Failed to load CMS page',
        };
      })
      .addCase(fetchPublicCategoryBySlug.pending, (state, action) => {
        const slug = action.meta.arg;
        state.byCategorySlug[slug] = {
          ...(state.byCategorySlug[slug] || {
            category: null,
            subcategories: [],
            uncategorizedItems: [],
          }),
          loading: true,
          error: null,
        };
      })
      .addCase(fetchPublicCategoryBySlug.fulfilled, (state, action) => {
        const { slug, category, subcategories, uncategorizedItems } = action.payload;
        state.byCategorySlug[slug] = {
          category,
          subcategories: subcategories || [],
          uncategorizedItems: uncategorizedItems || [],
          loading: false,
          loaded: true,
          error: null,
        };
      })
      .addCase(fetchPublicCategoryBySlug.rejected, (state, action) => {
        const slug = action.meta.arg;
        state.byCategorySlug[slug] = {
          ...(state.byCategorySlug[slug] || {
            category: null,
            subcategories: [],
            uncategorizedItems: [],
          }),
          loading: false,
          loaded: false,
          error: action.payload?.message || 'Failed to load category data',
        };
      })
      .addCase(fetchPublicItemBySlug.pending, (state, action) => {
        state.itemDetail = {
          slug: action.meta.arg,
          item: null,
          nextItem: null,
          loading: true,
          error: null,
        };
      })
      .addCase(fetchPublicItemBySlug.fulfilled, (state, action) => {
        state.itemDetail = {
          slug: action.payload.slug,
          item: action.payload.item,
          nextItem: action.payload.nextItem || null,
          loading: false,
          error: null,
        };
      })
      .addCase(fetchPublicItemBySlug.rejected, (state, action) => {
        state.itemDetail = {
          slug: action.meta.arg,
          item: null,
          nextItem: null,
          loading: false,
          error: action.payload?.message || 'Item not found',
        };
      })
      .addMatcher(
        (action) =>
          action.type.endsWith('/fulfilled') &&
          (action.type.startsWith('cms/save') ||
            action.type.startsWith('cms/delete') ||
            action.type.startsWith('contentItems/create') ||
            action.type.startsWith('contentItems/update') ||
            action.type.startsWith('contentItems/delete') ||
            action.type.startsWith('subcategories/create') ||
            action.type.startsWith('subcategories/update') ||
            action.type.startsWith('subcategories/delete')),
        (state) => {
          state.site.loaded = false;
          state.site.error = null;
          state.home.loaded = false;
          state.home.error = null;
          state.pagesByKey = {};
          state.byCategorySlug = {};
          state.itemDetail = {
            slug: null,
            item: null,
            nextItem: null,
            loading: false,
            error: null,
          };
        }
      );
  },
});

export default publicCatalogSlice.reducer;
