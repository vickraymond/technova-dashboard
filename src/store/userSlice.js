import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUserOverview = createAsyncThunk(
  "user/fetchOverview",
  async () => {
    // Simulates /user/overview API endpoint
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalUsers: 1250,
          activeToday: 1189,
          newThisWeek: 342,
          revenue: 12400,
        });
      }, 1000);
    });
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOverview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUserOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;