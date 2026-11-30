import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useAppDispatch } from '../../store/hooks'
import CartItem from './CartItem'
import CartSummary from './CartSummary'

import {
  removeFromCart,
  updateQuantity,
  checkoutCart,
  resetCheckout
} from './cartSlice'

import {
  selectCart,
  selectCartCount,
  selectTotalPrice,
  selectCheckoutStatus,
  selectCheckoutError,
  selectIsCheckingOut
} from './cartSelectors'

function Cart() {
  const dispatch = useAppDispatch()

  const cart = useSelector(selectCart)
  const cartCount = useSelector(selectCartCount)
  const totalPrice = useSelector(selectTotalPrice)

  const checkoutStatus = useSelector(selectCheckoutStatus)
  const checkoutError = useSelector(selectCheckoutError)
  const isCheckingOut = useSelector(selectIsCheckingOut)

  const [isOpen, setIsOpen] = useState(false)

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id))
  }

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }))
  }

  const handleCloseCart = () => {
    setIsOpen(false)
    dispatch(resetCheckout())
  }

  const handleToggleCart = () => {
    if (isOpen) {
      handleCloseCart()
    } else {
      setIsOpen(true)
    }
  }

  const handleCheckout = () => {
    dispatch(checkoutCart())
  }

  return (
    <div className="cart">
      <button
        className="cart-toggle"
        onClick={handleToggleCart}
        aria-expanded={isOpen}
      >
        Корзина ({cartCount})
      </button>

      {isOpen && (
        <div className="cart-dropdown">
          <div className="cart-header">
            <h3>Корзина</h3>

            <button
              onClick={handleCloseCart}
              aria-label="Закрыть корзину"
            >
              ×
            </button>
          </div>

          {checkoutStatus === 'succeeded' && (
            <div className="checkout-success" role="status">
              <p>Заказ успешно оформлен!</p>

              <button onClick={() => dispatch(resetCheckout())}>
                Закрыть уведомление
              </button>
            </div>
          )}

          {checkoutStatus === 'failed' && (
            <div className="checkout-error" role="alert">
              <p>
                {checkoutError || 'Не удалось оформить заказ'}
              </p>

              <button onClick={() => dispatch(resetCheckout())}>
                Закрыть уведомление
              </button>
            </div>
          )}

          <div className="cart-items">
            {cart.length === 0 ? (
              <p>Корзина пуста</p>
            ) : (
              cart.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={handleRemoveItem}
                  onQuantityChange={handleUpdateQuantity}
                  isCheckingOut={isCheckingOut}
                />
              ))
            )}
          </div>

          <CartSummary
            totalPrice={totalPrice}
            isEmpty={cart.length === 0}
            isCheckingOut={isCheckingOut}
            onCheckout={handleCheckout}
          />
        </div>
      )}
    </div>
  )
}

export default Cart