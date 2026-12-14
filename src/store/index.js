import { configureStore } from '@reduxjs/toolkit';
import adminsReducer from './slices/adminsSlice';
import authReducer from './slices/authSlice';
import categoriesReducer from './slices/categoriesSlice';
import cmsReducer from './slices/cmsSlice';
import contentItemsReducer from './slices/contentItemsSlice';
import publicCatalogReducer from './slices/publicCatalogSlice';
import saveProgressReducer from './slices/saveProgressSlice';
import subcategoriesReducer from './slices/subcategoriesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoriesReducer,
    subcategories: subcategoriesReducer,
    contentItems: contentItemsReducer,
    cms: cmsReducer,
    admins: adminsReducer,
    publicCatalog: publicCatalogReducer,
    saveProgress: saveProgressReducer,
  },
});

export default store;
