import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import mockAPI from '../api/mockServer';

// Async Thunks для работы с API
export const fetchFeedbacks = createAsyncThunk(
  'api/fetchFeedbacks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await mockAPI.getFeedback();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addFeedback = createAsyncThunk(
  'api/addFeedback',
  async (feedbackData, { rejectWithValue }) => {
    try {
      const response = await mockAPI.addFeedback(feedbackData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteFeedback = createAsyncThunk(
  'api/deleteFeedback',
  async (feedbackId, { rejectWithValue }) => {
    try {
      const response = await mockAPI.deleteFeedback(feedbackId);
      return { ...response, id: feedbackId };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'api/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await mockAPI.register(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  'api/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await mockAPI.login(credentials);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProfile = createAsyncThunk(
  'api/updateProfile',
  async ({ userId, profileData }, { rejectWithValue }) => {
    try {
      const response = await mockAPI.updateProfile(userId, profileData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getProfile = createAsyncThunk(
  'api/getProfile',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await mockAPI.getProfile(userId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Создаем slice
const apiSlice = createSlice({
  name: 'api',
  initialState: {
    feedbacks: [],
    user: null,
    profile: null,
    loading: false,
    error: null,
    success: false
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
    logout: (state) => {
      state.user = null;
      state.profile = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Feedbacks
      .addCase(fetchFeedbacks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeedbacks.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks = action.payload.data;
        state.success = true;
      })
      .addCase(fetchFeedbacks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Feedback
      .addCase(addFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks.push(action.payload.data);
        state.success = true;
      })
      .addCase(addFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete Feedback
      .addCase(deleteFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks = state.feedbacks.filter(feedback => feedback.id !== action.payload.id);
        state.success = true;
      })
      .addCase(deleteFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register User
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Login User
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
        state.success = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.data;
        state.success = true;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get Profile
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.data;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

// Экспортируем actions и reducer
export const { clearError, clearSuccess, logout } = apiSlice.actions;
export default apiSlice.reducer;