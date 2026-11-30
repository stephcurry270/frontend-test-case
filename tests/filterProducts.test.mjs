import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { filterProducts } from '../src/features/products/filterProducts.js'
import { mockProducts } from '../src/mocks/products.js'

describe('filterProducts', () => {
  it('returns all products without filters', () => {
    const result = filterProducts(mockProducts)

    assert.equal(result.length, 6)
  })

  it('filters products by name', () => {
    const result = filterProducts(mockProducts, {
      searchTerm: 'Samsung'
    })

    assert.equal(result.length, 2)
  })

  it('searches without case sensitivity', () => {
    const result = filterProducts(mockProducts, {
      searchTerm: 'SAMSUNG'
    })

    assert.equal(result.length, 2)
  })

  it('ignores leading and trailing spaces', () => {
    const result = filterProducts(mockProducts, {
      searchTerm: '  Samsung  '
    })

    assert.equal(result.length, 2)
  })

  it('filters products by category', () => {
    const result = filterProducts(mockProducts, {
      selectedCategory: 'phones'
    })

    assert.equal(result.length, 2)

    assert.ok(
      result.every(product => product.category === 'phones')
    )
  })

  it('combines search and category filters', () => {
    const result = filterProducts(mockProducts, {
      searchTerm: 'Samsung',
      selectedCategory: 'phones'
    })

    assert.equal(result.length, 1)
    assert.equal(result[0].name, 'Samsung Galaxy S23')
  })

  it('returns an empty array when nothing matches', () => {
    const result = filterProducts(mockProducts, {
      searchTerm: 'nonexistent product'
    })

    assert.deepEqual(result, [])
  })

  it('sorts products by price in ascending order', () => {
    const result = filterProducts(mockProducts, {
      sortBy: 'price'
    })

    assert.deepEqual(
      result.map(product => product.price),
      [399, 599, 699, 799, 1299, 1999]
    )
  })

  it('sorts products by name', () => {
    const result = filterProducts(mockProducts, {
      sortBy: 'name'
    })

    assert.deepEqual(
      result.map(product => product.name),
      [
        'Dell XPS 13',
        'iPad Air',
        'iPhone 14',
        'MacBook Pro',
        'Samsung Galaxy S23',
        'Samsung Galaxy Tab'
      ]
    )
  })

  it('does not mutate the original array', () => {
    const products = Object.freeze(
      mockProducts.map(product =>
        Object.freeze({ ...product })
      )
    )

    const originalProducts = structuredClone(products)

    const result = filterProducts(products, {
      sortBy: 'price'
    })

    assert.notEqual(result, products)
    assert.deepEqual(products, originalProducts)
  })

  it('handles an empty product list', () => {
    const result = filterProducts([])

    assert.deepEqual(result, [])
  })
})