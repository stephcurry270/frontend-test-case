import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  resetCheckout,
  checkoutCart
} from '../src/features/cart/cartSlice.js'

const product = {
  id: 1,
  name: 'iPhone 14',
  price: 799
}

const secondProduct = {
  id: 2,
  name: 'Samsung Galaxy S23',
  price: 699
}

function createCartWithProduct() {
  return cartReducer(undefined, addToCart(product))
}

function createCartDuringCheckout() {
  return cartReducer(
    createCartWithProduct(),
    checkoutCart.pending('test-request', undefined)
  )
}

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
    const state = createCartWithProduct()

    assert.equal(state.items.length, 1)

    assert.deepEqual(state.items[0], {
      ...product,
      quantity: 1
    })
  })

  it('increases quantity when adding the same product', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      addToCart(product)
    )

    assert.equal(state.items.length, 1)
    assert.equal(state.items[0].quantity, 2)
  })

  it('adds different products as separate items', () => {
    const state = cartReducer(
      createCartWithProduct(),
      addToCart(secondProduct)
    )

    assert.equal(state.items.length, 2)
    assert.equal(state.items[0].id, 1)
    assert.equal(state.items[1].id, 2)
  })

  it('removes a product from the cart', () => {
    const state = cartReducer(
      createCartWithProduct(),
      removeFromCart(product.id)
    )

    assert.deepEqual(state.items, [])
  })

  it('updates product quantity', () => {
    const state = cartReducer(
      createCartWithProduct(),
      updateQuantity({
        id: product.id,
        quantity: 5
      })
    )

    assert.equal(state.items[0].quantity, 5)
  })

  it('removes a product when quantity becomes zero', () => {
    const state = cartReducer(
      createCartWithProduct(),
      updateQuantity({
        id: product.id,
        quantity: 0
      })
    )

    assert.deepEqual(state.items, [])
  })

  it('rejects negative quantity', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      updateQuantity({
        id: product.id,
        quantity: -1
      })
    )

    assert.deepEqual(state, initialState)
  })

  it('rejects fractional quantity', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      updateQuantity({
        id: product.id,
        quantity: 1.5
      })
    )

    assert.deepEqual(state, initialState)
  })

  it('rejects string quantity', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      updateQuantity({
        id: product.id,
        quantity: '5'
      })
    )

    assert.deepEqual(state, initialState)
  })

  it('ignores quantity updates for unknown products', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      updateQuantity({
        id: 999,
        quantity: 5
      })
    )

    assert.deepEqual(state, initialState)
  })

  it('ignores removal of unknown products', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      removeFromCart(999)
    )

    assert.deepEqual(state, initialState)
  })

  it('prevents adding products during checkout', () => {
    const initialState = createCartDuringCheckout()

    const state = cartReducer(
      initialState,
      addToCart(secondProduct)
    )

    assert.equal(state.checkoutStatus, 'loading')
    assert.deepEqual(state, initialState)
  })

  it('prevents removing products during checkout', () => {
    const initialState = createCartDuringCheckout()

    const state = cartReducer(
      initialState,
      removeFromCart(product.id)
    )

    assert.deepEqual(state, initialState)
  })

  it('prevents quantity updates during checkout', () => {
    const initialState = createCartDuringCheckout()

    const state = cartReducer(
      initialState,
      updateQuantity({
        id: product.id,
        quantity: 10
      })
    )

    assert.deepEqual(state, initialState)
  })

  it('prevents checkout reset while loading', () => {
    const initialState = createCartDuringCheckout()

    const state = cartReducer(
      initialState,
      resetCheckout()
    )

    assert.deepEqual(state, initialState)
  })

  it('does not mutate the previous state', () => {
    const initialState = createCartWithProduct()

    const state = cartReducer(
      initialState,
      addToCart(product)
    )

    assert.equal(initialState.items[0].quantity, 1)
    assert.equal(state.items[0].quantity, 2)
    assert.notEqual(state, initialState)
  })
})