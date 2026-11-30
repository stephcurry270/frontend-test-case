import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { createOrder } from './cartApi'

export const checkoutCart = createAsyncThunk(
  'cart/checkoutCart',

  async (_, { getState }) => {
    const items = getState().cart.items

    return createOrder(items)
  },

  {
    condition: (_, { getState }) => {
      const { cart } = getState()

      return (
        cart.checkoutStatus !== 'loading' &&
        cart.items.length > 0
      )
    }
  }
)

const initialState = {
  items: [],
  checkoutStatus: 'idle',
  checkoutError: null
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    addToCart: (state, action) => {
      if (state.checkoutStatus === 'loading') {
        return
      }

      const product = action.payload

      const existingItem = state.items.find(
        item => item.id === product.id
      )

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({
          ...product,
          quantity: 1
        })
      }
    },

    removeFromCart: (state, action) => {
      if (state.checkoutStatus === 'loading') {
        return
      }

      state.items = state.items.filter(
        item => item.id !== action.payload
      )
    },

    updateQuantity: (state, action) => {
      if (state.checkoutStatus === 'loading') {
        return
      }

      const { id, quantity } = action.payload

      if (!Number.isInteger(quantity) || quantity < 0) {
        return
      }

      if (quantity === 0) {
        state.items = state.items.filter(
          item => item.id !== id
        )
        return
      }

      const item = state.items.find(
        item => item.id === id
      )

      if (item) {
        item.quantity = quantity
      }
    },

    clearCart: (state) => {
      if (state.checkoutStatus === 'loading') {
        return
      }

      state.items = []
    },

    resetCheckout: state => {
      if (state.checkoutStatus === 'loading') {
        return
      }

      state.checkoutStatus = 'idle'
      state.checkoutError = null
    }
  },

  extraReducers: builder => {
    builder
      .addCase(checkoutCart.pending, state => {
        state.checkoutStatus = 'loading'
        state.checkoutError = null
      })

      .addCase(checkoutCart.fulfilled, state => {
        state.checkoutStatus = 'succeeded'
        state.items = []
      })

      .addCase(checkoutCart.rejected, (state, action) => {
        state.checkoutStatus = 'failed'
        state.checkoutError = action.error?.message
          ?? 'Не удалось оформить заказ'
      })
  }
})

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  resetCheckout
} = cartSlice.actions

export default cartSlice.reducer