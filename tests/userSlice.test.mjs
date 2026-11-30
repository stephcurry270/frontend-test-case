import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { configureStore } from '@reduxjs/toolkit'

import userReducer, {
  fetchUser
} from '../src/features/user/userSlice.js'

import {
  mockUser
} from '../src/mocks/user.js'

function createTestStore() {
  return configureStore({
    reducer: {
      user: userReducer
    }
  })
}

describe('userSlice', () => {
  it('returns the initial state', () => {
    const store = createTestStore()

    assert.deepEqual(store.getState().user, {
      data: null,
      status: 'idle',
      error: null
    })
  })

  it('successfully loads user data', async () => {
    const store = createTestStore()

    const request = store.dispatch(fetchUser())

    const pendingState = store.getState().user

    assert.equal(pendingState.status, 'loading')
    assert.equal(pendingState.error, null)

    const result = await request

    const finalState = store.getState().user

    assert.ok(fetchUser.fulfilled.match(result))

    assert.equal(finalState.status, 'succeeded')
    assert.equal(finalState.error, null)
    assert.deepEqual(finalState.data, mockUser)
  })

  it('prevents duplicate user requests', async () => {
    const store = createTestStore()

    const firstRequest = store.dispatch(fetchUser())

    const secondResult = await store.dispatch(
      fetchUser()
    )

    assert.ok(
      fetchUser.rejected.match(secondResult)
    )

    assert.equal(secondResult.meta.condition, true)

    assert.equal(
      store.getState().user.status,
      'loading'
    )

    const firstResult = await firstRequest

    assert.ok(
      fetchUser.fulfilled.match(firstResult)
    )

    assert.equal(
      store.getState().user.status,
      'succeeded'
    )
  })

  it('handles loading errors and allows retry', async () => {
    const store = createTestStore()

    store.dispatch(
      fetchUser.pending('test-request', undefined)
    )

    store.dispatch(
      fetchUser.rejected(
        new Error('Failed to load user'),
        'test-request',
        undefined
      )
    )

    const failedState = store.getState().user

    assert.equal(failedState.status, 'failed')

    assert.equal(
      failedState.error,
      'Failed to load user'
    )

    const retryRequest = store.dispatch(fetchUser())

    assert.equal(
      store.getState().user.status,
      'loading'
    )

    assert.equal(
      store.getState().user.error,
      null
    )

    const result = await retryRequest

    assert.ok(fetchUser.fulfilled.match(result))

    assert.deepEqual(store.getState().user, {
      data: mockUser,
      status: 'succeeded',
      error: null
    })
  })
})