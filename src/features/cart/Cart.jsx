import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CartItem from './CartItem'
import CartSummary from './CartSummary'

import {
  removeFromCart,
  updateQuantity,
  clearCart
} from './cartSlice'

import {
  selectCart,
  selectCartCount,
  selectTotalPrice
} from './cartSelectors'

function Cart() {
  const dispatch = useDispatch()
  const cart = useSelector(selectCart)
  const cartCount = useSelector(selectCartCount)
  const totalPrice = useSelector(selectTotalPrice)

  const [isOpen, setIsOpen] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id))
  }

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }))
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      alert('Заказ оформлен!')
      dispatch(clearCart())
      setIsCheckingOut(false)
      setIsOpen(false)
    }, 1000)
  }

  return (
    <div className="cart">
      <button
        className="cart-toggle"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
      >
        Корзина ({cartCount})
      </button>

      {isOpen && (
        <div className="cart-dropdown">
          <div className="cart-header">
            <h3>Корзина</h3>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Закрыть корзину"
            >
              ×
            </button>
          </div>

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