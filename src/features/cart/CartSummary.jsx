function CartSummary({
                       totalPrice,
                       isEmpty,
                       isCheckingOut,
                       onCheckout
                     }) {
  return (
    <div className="cart-footer">
      <div className="total">
        Итого: ${totalPrice}
      </div>

      <button
        className="checkout-btn"
        onClick={onCheckout}
        disabled={isEmpty || isCheckingOut}
      >
        {isCheckingOut
          ? 'Оформляем...'
          : 'Оформить заказ'
        }
      </button>
    </div>
  )
}

export default CartSummary