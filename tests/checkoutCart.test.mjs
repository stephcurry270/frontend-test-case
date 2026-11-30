import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { configureStore } from '@reduxjs/toolkit'

import cartReducer, {
  addToCart,
  checkoutCart,
  resetCheckout
} from '../src/features/cart/cartSlice.js'

const product = {
  id: 1,
  name: 'iPhone 14',
  price: 799
}

function createTestStore() {
  return configureStore({
    reducer: {
      cart: cartReducer
    }
  })
}

describe('checkoutCart', () => {
  it('successfully completes checkout and clears the cart', async () => {
    const store = createTestStore()

    store.dispatch(addToCart(product))

    const request = store.dispatch(checkoutCart())

    const pendingState = store.getState().cart

    assert.equal(pendingState.checkoutStatus, 'loading')
    assert.equal(pendingState.checkoutError, null)
    assert.equal(pendingState.items.length, 1)

    const result = await request

    const finalState = store.getState().cart

    assert.ok(checkoutCart.fulfilled.match(result))
    assert.equal(finalState.checkoutStatus, 'succeeded')
    assert.equal(finalState.checkoutError, null)
    assert.deepEqual(finalState.items, [])
  })

  it('prevents checkout when the cart is empty', async () => {
    const store = createTestStore()

    const initialState = store.getState().cart

    const result = await store.dispatch(checkoutCart())

    assert.ok(checkoutCart.rejected.match(result))
    assert.equal(result.meta.condition, true)

    assert.deepEqual(
      store.getState().cart,
      initialState
    )
  })

  it('prevents duplicate checkout requests', async () => {
    const store = createTestStore()

    store.dispatch(addToCart(product))

    const firstRequest = store.dispatch(checkoutCart())

    const secondResult = await store.dispatch(checkoutCart())

    assert.ok(checkoutCart.rejected.match(secondResult))
    assert.equal(secondResult.meta.condition, true)

    assert.equal(
      store.getState().cart.checkoutStatus,
      'loading'
    )

    const firstResult = await firstRequest

    assert.ok(checkoutCart.fulfilled.match(firstResult))

    assert.equal(
      store.getState().cart.checkoutStatus,
      'succeeded'
    )
  })

  it('preserves cart items when checkout is aborted', async () => {
    const store = createTestStore()

    store.dispatch(addToCart(product))

    const originalItems = store.getState().cart.items

    const request = store.dispatch(checkoutCart())

    request.abort('Checkout cancelled')

    const result = await request

    const state = store.getState().cart

    assert.ok(checkoutCart.rejected.match(result))
    assert.equal(result.meta.aborted, true)
    assert.equal(state.checkoutStatus, 'failed')
    assert.equal(state.checkoutError, 'Checkout cancelled')

    assert.deepEqual(state.items, originalItems)
  })

  it('handles a rejected checkout action and preserves items', () => {
    const store = createTestStore()

    store.dispatch(addToCart(product))

    const originalItems = store.getState().cart.items

    store.dispatch(
      checkoutCart.pending('test-request', undefined)
    )

    store.dispatch(
      checkoutCart.rejected(
        new Error('Server error'),
        'test-request',
        undefined
      )
    )

    const state = store.getState().cart

    assert.equal(state.checkoutStatus, 'failed')
    assert.equal(state.checkoutError, 'Server error')
    assert.deepEqual(state.items, originalItems)
  })

  it('resets checkout error without removing cart items', () => {
    const store = createTestStore()

    store.dispatch(addToCart(product))

    const originalItems = store.getState().cart.items

    store.dispatch(
      checkoutCart.rejected(
        new Error('Server error'),
        'test-request',
        undefined
      )
    )

    store.dispatch(resetCheckout())

    const state = store.getState().cart

    assert.equal(state.checkoutStatus, 'idle')
    assert.equal(state.checkoutError, null)
    assert.deepEqual(state.items, originalItems)
  })
})