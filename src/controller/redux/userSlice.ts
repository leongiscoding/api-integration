import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from "../api/axiosClient";

interface User {
    id: number;
    name: string;
    email: string;
}

interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
}

export const fetchUsers = createAsyncThunk<User[]>("users/fetch", async () => {
  const data = await getUsers();
  const usersArray = Array.isArray(data) ? data : [];
  return usersArray.map((u: any) => ({
    id: u.id,
    name: u.name,
    email: u.email,
  }));
});

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch users";
      });
  },
});

export default usersSlice.reducer;
