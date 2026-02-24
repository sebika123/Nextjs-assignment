import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { AuthState } from '@/lib/types';
import { loginUser } from '@/lib/api';

const AUTH_KEY = 'ecommerce_auth';

function loadAuth(): { token: string | null; user: { username: string } | null } {
  if (typeof window === 'undefined') return { token: null, user: null };
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : { token: null, user: null };
  } catch {
    return { token: null, user: null };
  }
}

function saveAuth(token: string | null, user: { username: string } | null) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ token, user }));
  } catch {}
}

export const loginAsync = createAsyncThunk(
  'auth/login',
  async (
    { username, password }: { username: string; password: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await loginUser(username, password);
    if (error || !data) {
      return rejectWithValue(error?.message ?? 'Login failed');
    }
    return { token: data.token, user: { username } };
  }
);

const initialState: AuthState = {
  token: null,
  user: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuth(state) {
      const { token, user } = loadAuth();
      state.token = token;
      state.user = user;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.error = null;
      saveAuth(null, null);
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        saveAuth(action.payload.token, action.payload.user);
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { hydrateAuth, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
