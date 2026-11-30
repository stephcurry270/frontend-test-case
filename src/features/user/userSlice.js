import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { getUser } from './userApi'

export const fetchUser = createAsyncThunk(
  'user/fetchUser',

  async () => {
    return getUser()
  },

  {
    condition: (_, { getState }) => {
      return getState().user.status !== 'loading'
    }
  }
)

const initialState = {
  data: null,
  status: 'idle',
  error: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,

  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(fetchUser.pending, state => {
        state.status = 'loading'
        state.error = null
      })

      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.data = action.payload
      })

      .addCase(fetchUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error?.message
          ?? 'Не удалось загрузить пользователя'
      })
  }
})

export default userSlice.reducer