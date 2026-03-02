import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  username: string;
  token: string;
}

interface UserPayload {
  username: string;
  token: string;
}

const initialState: UserState = {
  username: '',
  token: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserPayload>) {
      state.username = action.payload.username;
      state.token = action.payload.token;
    },
    logout(state) {
      state.username = '';
      state.token = '';
    },
  },
});

export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer;