import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { getProducts } from './productsApi'

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',

  async () => {
    return getProducts()
  },

  {
    condition: (_, { getState }) => {
      return getState().products.status !== 'loading'
    }
  }
)

const initialState = {
  items: [],
  status: 'idle',
  error: null
}

const productsSlice = createSlice({
  name: 'products',
  initialState,

  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.status = 'loading'
        state.error = null
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error?.message
          ?? 'Не удалось загрузить товары'
      })
  }
})

export default productsSlice.reducer