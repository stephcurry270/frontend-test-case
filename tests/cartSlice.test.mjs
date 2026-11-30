import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import cartReducer, {
  addToCart
} from '../src/features/cart/cartSlice.js'

describe('cartSlice', () => {
  it('returns the initial state', () => {
    const state = cartReducer(undefined, {
      type: 'unknown'
    })

    assert.deepEqual(state, {
      items: [],
      checkoutStatus: 'idle',
      checkoutError: null
    })
  })

  it('adds a product to the cart', () => {
    const product = {
      id: 1,
      name: 'iPhone 14',
      price: 799
    }

    const state = cartReducer(
      undefined,
      addToCart(product)
    )

    assert.equal(state.items.length, 1)

    assert.deepEqual(state.items[0], {
      ...product,
      quantity: 1
    })
  })
})