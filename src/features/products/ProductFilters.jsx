import { useState } from 'react'

function ProductFilters({
  searchTerm,
  selectedCategory,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  const [showFilters, setShowFilters] = useState(true)

  return (
    <div className="filters">
      <div className="search">
        <input
          type="text"
          placeholder="Поиск товаров..."
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
          aria-label="Поиск товаров"
        />
      </div>

      <div className="filter-controls">
        {showFilters && (
          <>
            <select
              value={selectedCategory}
              onChange={e => onCategoryChange(e.target.value)}
              aria-label="Категория товаров"
            >
              <option value="all">Все категории</option>
              <option value="phones">Телефоны</option>
              <option value="laptops">Ноутбуки</option>
              <option value="tablets">Планшеты</option>
            </select>

            <select
              value={sortBy}
              onChange={e => onSortChange(e.target.value)}
              aria-label="Сортировка товаров"
            >
              <option value="name">По названию</option>
              <option value="price">По цене</option>
            </select>
          </>
        )}

        <button
          onClick={() => setShowFilters(prev => !prev)}
          aria-expanded={showFilters}
        >
          {showFilters ? 'Скрыть фильтры' : 'Показать фильтры'}
        </button>
      </div>
    </div>
  )
}

export default ProductFilters