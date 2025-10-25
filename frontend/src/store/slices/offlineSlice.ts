/* eslint-disable @typescript-eslint/no-explicit-any */


import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { REHYDRATE } from 'redux-persist';

interface OfflineState {
  isOnline: boolean;
  pendingActions: Array<{
    type: string;
    payload: any;
    timestamp: number;
  }>;
}

const initialState: OfflineState = {
  isOnline: navigator.onLine,
  pendingActions: [],
};

const offlineSlice = createSlice({
  name: 'offline',
  initialState,
  reducers: {
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },

    addPendingAction: (state, action: PayloadAction<{ type: string; payload: any }>) => {
      state.pendingActions.push({
        ...action.payload,
        timestamp: Date.now(),
      });
    },

    clearPendingActions: (state) => {
      state.pendingActions = [];
    },

    removePendingAction: (state, action: PayloadAction<number>) => {
      state.pendingActions = state.pendingActions.filter(
        (_, index) => index !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(REHYDRATE, (state) => {


      if (state) {
        state.isOnline = navigator.onLine;
      }
    });
  },
});

export const {
  setOnlineStatus,
  addPendingAction,
  clearPendingActions,
  removePendingAction,
} = offlineSlice.actions;

export default offlineSlice.reducer;