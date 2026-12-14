import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  active: false,
  activeCount: 0,
  hasMedia: false,
  percent: null,
  label: 'Saving changes...',
};

const saveProgressSlice = createSlice({
  name: 'saveProgress',
  initialState,
  reducers: {
    startSaveProgress(state, action) {
      const hasMedia = Boolean(action.payload?.hasMedia);
      state.activeCount += 1;
      state.active = true;
      state.hasMedia = state.hasMedia || hasMedia;
      state.percent = hasMedia ? 0 : null;
      state.label =
        action.payload?.label ||
        (hasMedia ? 'Uploading media & saving...' : 'Saving changes...');
    },
    updateSaveProgress(state, action) {
      if (!state.active) return;
      if (typeof action.payload?.percent === 'number') {
        const clamped = Math.max(0, Math.min(100, Math.round(action.payload.percent)));
        state.percent =
          typeof state.percent === 'number' ? Math.max(state.percent, clamped) : clamped;
      }
      if (action.payload?.label) {
        state.label = action.payload.label;
      }
    },
    finishSaveProgress(state) {
      state.activeCount = Math.max(0, state.activeCount - 1);
      if (state.activeCount === 0) {
        state.active = false;
        state.hasMedia = false;
        state.percent = null;
        state.label = 'Saving changes...';
      }
    },
  },
});

export const { startSaveProgress, updateSaveProgress, finishSaveProgress } =
  saveProgressSlice.actions;
export default saveProgressSlice.reducer;
