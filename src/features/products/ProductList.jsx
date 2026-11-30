import { useState, useEffect, useMemo, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useAppDispatch } from '../../store/hooks'
import ProductCard from './ProductCard'
import ProductFilters from './ProductFilters'
import { selectIsCheckingOut } from '../cart/cartSelectors'
import { filterProducts } from './filterProducts'

import { fetchProducts } from './productsSlice'

import {
  selectProducts,
  selectProductsStatus,
  selectProductsError
} from './productsSelectors'

import { addToCart } from '../cart/cartSlice'

function ProductList() {
  const dispatch = useAppDispatch()

  const products = useSelector(selectProducts)
  const status = useSelector(selectProductsStatus)
  const error = useSelector(selectProductsError)
  const isCheckingOut = useSelector(selectIsCheckingOut)

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const filteredProducts = useMemo(() => {
    return filterProducts(products, {
      searchTerm,
      selectedCategory,
      sortBy
    })
  }, [products, searchTerm, selectedCategory, sortBy])

  const handleAddToCart = useCallback((product) => {
    dispatch(addToCart(product))
  }, [dispatch])

  if (status === 'idle' || status === 'loading') {
    return (
      <div className="loading">
        Загрузка товаров...
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <div className="product-list">
        <p role="alert">
          {error || 'Не удалось загрузить товары'}
        </p>

        <button onClick={() => dispatch(fetchProducts())}>
          Повторить загрузку
        </button>
      </div>
    )
  }

  return (
    <div className="product-list">
      <ProductFilters
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        sortBy={sortBy}
        onSearchChange={setSearchTerm}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortBy}
      />

      <div className="products">
        {filteredProducts.length === 0 ? (
          <p>Товары не найдены</p>
        ) : (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              isCheckingOut={isCheckingOut}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default ProductList