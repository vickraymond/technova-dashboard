import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchActivityLogs = createAsyncThunk(
  "activity/fetchLogs",
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, user: "John Doe", action: "Logged in", time: "2 mins ago" },
          { id: 2, user: "Jane Smith", action: "Updated profile", time: "5 mins ago" },
          { id: 3, user: "Mike Johnson", action: "Made a purchase", time: "10 mins ago" },
          { id: 4, user: "Sarah Connor", action: "Logged out", time: "15 mins ago" },
          { id: 5, user: "Aigbologa", action: "Deployed new feature", time: "20 mins ago" },
        ]);
      }, 1200);
    });
  }
);

const activitySlice = createSlice({
  name: "activity",
  initialState: {
    logs: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivityLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActivityLogs.fulfilled, (state, action) => {
        state.loading = false;
        state.logs = action.payload;
      })
      .addCase(fetchActivityLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default activitySlice.reducer;