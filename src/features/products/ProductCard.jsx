import { memo, } from 'react'

function ProductCard({
  product,
  onAddToCart,
  isCheckingOut,
}) {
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

      <button
        onClick={() => onAddToCart(product)}
        disabled={isCheckingOut}
      >
        Добавить в корзину
      </button>
    </div>
  )
}

export default memo(ProductCard)