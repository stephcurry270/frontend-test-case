import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import {
  selectCart,
  selectCartCount,
  selectTotalPrice,
  selectCheckoutStatus,
  selectCheckoutError,
  selectIsCheckingOut
} from '../src/features/cart/cartSelectors.js'

function createState(
  items = [],
  checkoutStatus = 'idle',
  checkoutError = null
) {
  return {
    cart: {
      items,
      checkoutStatus,
      checkoutError
    }
  }
}

const items = [
  {
    id: 1,
    name: 'iPhone 14',
    price: 799,
    quantity: 2
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    price: 699,
    quantity: 3
  }
]

describe('cartSelectors', () => {
  it('returns cart items', () => {
    const state = createState(items)

    assert.equal(selectCart(state), items)
  })

  it('returns zero quantity for an empty cart', () => {
    const state = createState()

    assert.equal(selectCartCount(state), 0)
  })

  it('calculates total product quantity', () => {
    const state = createState(items)

    assert.equal(selectCartCount(state), 5)
  })

  it('returns zero price for an empty cart', () => {
    const state = createState()

    assert.equal(selectTotalPrice(state), 0)
  })

  it('calculates total cart price', () => {
    const state = createState(items)

    assert.equal(selectTotalPrice(state), 3695)
  })

  it('returns checkout status', () => {
    const state = createState(items, 'succeeded')

    assert.equal(
      selectCheckoutStatus(state),
      'succeeded'
    )
  })

  it('returns checkout error', () => {
    const state = createState(
      items,
      'failed',
      'Не удалось оформить заказ'
    )

    assert.equal(
      selectCheckoutError(state),
      'Не удалось оформить заказ'
    )
  })

  it('returns null when checkout error is absent', () => {
    const state = createState()

    assert.equal(selectCheckoutError(state), null)
  })

  it('returns true during checkout', () => {
    const state = createState(items, 'loading')

    assert.equal(selectIsCheckingOut(state), true)
  })

  it('returns false when checkout is not loading', () => {
    const statuses = ['idle', 'succeeded', 'failed']

    for (const status of statuses) {
      const state = createState(items, status)

      assert.equal(selectIsCheckingOut(state), false)
    }
  })

  it('memoizes the cart count calculation', () => {
    const state = createState([...items])

    selectCartCount.resetRecomputations()

    selectCartCount(state)
    selectCartCount(state)
    selectCartCount(state)

    assert.equal(
      selectCartCount.recomputations(),
      1
    )
  })

  it('memoizes the total price calculation', () => {
    const state = createState([...items])

    selectTotalPrice.resetRecomputations()

    selectTotalPrice(state)
    selectTotalPrice(state)
    selectTotalPrice(state)

    assert.equal(
      selectTotalPrice.recomputations(),
      1
    )
  })

  it('recalculates values when cart items change', () => {
    const initialState = createState(items)

    const updatedState = createState([
      {
        ...items[0],
        quantity: 1
      },
      items[1]
    ])

    assert.equal(selectCartCount(initialState), 5)
    assert.equal(selectCartCount(updatedState), 4)

    assert.equal(selectTotalPrice(initialState), 3695)
    assert.equal(selectTotalPrice(updatedState), 2896)
  })

  it('does not recalculate totals when only checkout status changes', () => {
    const initialState = createState([...items])

    const updatedState = createState(
      initialState.cart.items,
      'loading'
    )

    selectCartCount.resetRecomputations()
    selectTotalPrice.resetRecomputations()

    selectCartCount(initialState)
    selectTotalPrice(initialState)

    selectCartCount(updatedState)
    selectTotalPrice(updatedState)

    assert.equal(selectCartCount.recomputations(), 1)
    assert.equal(selectTotalPrice.recomputations(), 1)
  })
})