import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { configureStore } from '@reduxjs/toolkit'

import productsReducer, {
  fetchProducts
} from '../src/features/products/productsSlice.js'

import {
  mockProducts
} from '../src/mocks/products.js'

function createTestStore() {
  return configureStore({
    reducer: {
      products: productsReducer
    }
  })
}

describe('productsSlice', () => {
  it('returns the initial state', () => {
    const store = createTestStore()

    assert.deepEqual(store.getState().products, {
      items: [],
      status: 'idle',
      error: null
    })
  })

  it('successfully loads products', async () => {
    const store = createTestStore()

    const request = store.dispatch(fetchProducts())

    const pendingState = store.getState().products

    assert.equal(pendingState.status, 'loading')
    assert.equal(pendingState.error, null)

    const result = await request

    const finalState = store.getState().products

    assert.ok(fetchProducts.fulfilled.match(result))

    assert.equal(finalState.status, 'succeeded')
    assert.equal(finalState.error, null)
    assert.deepEqual(finalState.items, mockProducts)
  })

  it('prevents duplicate product requests', async () => {
    const store = createTestStore()

    const firstRequest = store.dispatch(fetchProducts())

    const secondResult = await store.dispatch(
      fetchProducts()
    )

    assert.ok(
      fetchProducts.rejected.match(secondResult)
    )

    assert.equal(secondResult.meta.condition, true)

    assert.equal(
      store.getState().products.status,
      'loading'
    )

    const firstResult = await firstRequest

    assert.ok(
      fetchProducts.fulfilled.match(firstResult)
    )

    assert.equal(
      store.getState().products.status,
      'succeeded'
    )
  })

  it('handles loading errors and allows retry', async () => {
    const store = createTestStore()

    store.dispatch(
      fetchProducts.pending('test-request', undefined)
    )

    store.dispatch(
      fetchProducts.rejected(
        new Error('Failed to load products'),
        'test-request',
        undefined
      )
    )

    const failedState = store.getState().products

    assert.equal(failedState.status, 'failed')

    assert.equal(
      failedState.error,
      'Failed to load products'
    )

    const retryRequest = store.dispatch(fetchProducts())

    assert.equal(
      store.getState().products.status,
      'loading'
    )

    assert.equal(
      store.getState().products.error,
      null
    )

    const result = await retryRequest

    assert.ok(fetchProducts.fulfilled.match(result))

    assert.deepEqual(store.getState().products, {
      items: mockProducts,
      status: 'succeeded',
      error: null
    })
  })
})