function ProductCard({ product, onAddToCart }) {
  const {
    name,
    image,
    description,
    price
  } = product

  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>
      <p>{description}</p>

      <div className="price">${price}</div>

      <button onClick={() => onAddToCart(product)}>
        Добавить в корзину
      </button>
    </div>
  )
}

export default ProductCard