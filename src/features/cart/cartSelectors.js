import { createSelector } from '@reduxjs/toolkit'

export const selectCart = state => state.cart.items

export const selectCartCount = createSelector(
  [selectCart],
  items => items.reduce(
    (total, item) => total + item.quantity,
    0
  )
)

export const selectTotalPrice = createSelector(
  [selectCart],
  items => items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )
)

export const selectCheckoutStatus = state =>
  state.cart.checkoutStatus

export const selectCheckoutError = state =>
  state.cart.checkoutError

export const selectIsCheckingOut = state =>
  state.cart.checkoutStatus === 'loading'