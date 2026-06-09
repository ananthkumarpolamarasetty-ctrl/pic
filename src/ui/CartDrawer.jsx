// src/ui/CartDrawer.jsx
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCartIsOpen, selectCartItems, selectCartTotal,
  closeCart, updateQty, removeItem, clearCart
} from '../slices/cartSlice'

export default function CartDrawer() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectCartIsOpen)
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  const [checkoutStep, setCheckoutStep] = useState(0) // 0=cart, 1=success

  const handleCheckout = () => {
    if (items.length === 0) return
    setCheckoutStep(1) // show success modal
    dispatch(closeCart())
  }

  const handleCloseSuccess = () => {
    setCheckoutStep(0)
    dispatch(clearCart())
  }

  return (
    <>
      {/* Drawer */}
      <div className={`cart-backdrop ${isOpen ? 'open' : ''}`} onClick={() => dispatch(closeCart())} />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3><i className="fas fa-shopping-basket" /> Your Cart</h3>
          <button className="close-btn" onClick={() => dispatch(closeCart())} aria-label="Close cart">
            <i className="fas fa-times" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <i className="fas fa-box-open" />
            <p>Your cart is empty.</p>
            <button className="btn-outline" onClick={() => dispatch(closeCart())} style={{ marginTop: 16 }}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img">{item.emoji}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-title">{item.name}</div>
                    <div className="cart-item-price">{item.price}</div>
                    <div className="cart-item-controls">
                      <button className="qty-btn" onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))}>-</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}>+</button>
                      <button className="remove-btn" onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="cart-summary-row">
                <span>Delivery</span>
                <span>{total > 599 ? 'FREE' : '₹50'}</span>
              </div>
              <div className="cart-summary-row total">
                <span>Total</span>
                <span>₹{total > 599 ? total : total + 50}</span>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Secure Checkout <i className="fas fa-lock" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Checkout Success Modal */}
      {checkoutStep === 1 && (
        <div className="checkout-modal-overlay">
          <div className="checkout-modal">
            <div className="checkout-success-icon"><i className="fas fa-check" /></div>
            <h2>Order Successful!</h2>
            <p>Your homemade pickles are being prepared with love and will be dispatched shortly.</p>
            <div className="order-details">
              <div className="order-row"><span>Order ID</span><span className="order-val">#PK{Math.floor(10000 + Math.random() * 90000)}</span></div>
              <div className="order-row"><span>Status</span><span className="order-val" style={{ color: 'var(--green-light)' }}>Confirmed</span></div>
              <div className="order-row"><span>Total Paid</span><span className="order-val">₹{total > 599 ? total : total + 50}</span></div>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCloseSuccess}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </>
  )
}
