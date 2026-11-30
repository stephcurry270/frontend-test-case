function CartItem({
  item,
  onRemove,
  onQuantityChange,
  isCheckingOut
}) {
  const {
    id,
    name,
    image,
    price,
    quantity
  } = item

  return (
    <div className="cart-item">
      <img src={image} alt={name} />

      <div className="item-details">
        <h4>{name}</h4>
        <p>${price}</p>

        <div className="quantity-controls">
          <button
            onClick={() => onQuantityChange(id, quantity - 1)}
            aria-label={`Уменьшить количество ${name}`}
            disabled={isCheckingOut}
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() => onQuantityChange(id, quantity + 1)}
            aria-label={`Увеличить количество ${name}`}
            disabled={isCheckingOut}
          >
            +
          </button>
        </div>
      </div>

      <button
        className="remove-btn"
        onClick={() => onRemove(id)}
        aria-label={`Удалить ${name}`}
        disabled={isCheckingOut}
      >
        Удалить
      </button>
    </div>
  )
}

export default CartItem