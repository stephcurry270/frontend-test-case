export function filterProducts(
  products,
  { searchTerm = '', selectedCategory = 'all', sortBy = 'name' } = {}
) {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  return products
    .filter(product => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(normalizedSearch)

      const matchesCategory =
        selectedCategory === 'all' ||
        product.category === selectedCategory

      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name)
      }

      if (sortBy === 'price') {
        return a.price - b.price
      }

      return 0
    })
}