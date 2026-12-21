import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  loginUser,
  getUserProfile,
  updateUserName,
} from "../services/authService";

// Authenticate the user and retrieve their profile
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const token = await loginUser(email, password);
      const user = await getUserProfile(token);

      return { token, user };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Restore the user session using a stored token
export const restoreSession = createAsyncThunk(
  "auth/restoreSession",
  async (_, { rejectWithValue }) => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) {
      return rejectWithValue("No stored session");
    }

    try {
      const user = await getUserProfile(token);

      return { token, user };
    } catch (error) {
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");

      return rejectWithValue(error.message);
    }
  },
);

// Update the authenticated user's username
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (userName, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      const user = await updateUserName(token, userName);

      return user;
    } catch (error) {
      // Display user-friendly message if the network request fails
      if (error instanceof TypeError) {
        return rejectWithValue(
          "Unable to update your username. Please check your connection and try again.",
        );
      }

      return rejectWithValue(error.message);
    }
  },
);

// Initial authentication state
const initialState = {
  token: null,
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  isRestoring: true,
  isUpdating: false,
  updateError: null,
};

// Authentication slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: () => ({
      ...initialState,
      isRestoring: false,
    }),

    // Clear the profile update error
    clearUpdateError: (state) => {
      state.updateError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login request in progress
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Login successful
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })

      // Login failed
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload || "Login failed";
      })

      // Session restoration in progress
      .addCase(restoreSession.pending, (state) => {
        state.isRestoring = true;
        state.loading = true;
        state.error = null;
      })

      // Session successfully restored
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isRestoring = false;
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })

      // Session unavailable or invalid
      .addCase(restoreSession.rejected, (state) => {
        state.isRestoring = false;
        state.loading = false;
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      })

      // Profile update in progress
      .addCase(updateProfile.pending, (state) => {
        state.isUpdating = true;
        state.updateError = null;
      })

      // Profile successfully updated
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.user = {
          ...state.user,
          userName: action.payload.userName,
        };
        state.updateError = null;
      })

      // Profile update failed
      .addCase(updateProfile.rejected, (state, action) => {
        state.isUpdating = false;
        state.updateError = action.payload || "Failed to update username";
      });
  },
});

export const { logout, clearUpdateError } = authSlice.actions;

export default authSlice.reducer;
