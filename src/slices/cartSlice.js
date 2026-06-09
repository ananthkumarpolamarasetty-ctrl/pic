// src/slices/cartSlice.js
// Manages the shopping cart state using Redux Toolkit

import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],           // { id, name, price, qty, emoji }
    isOpen: false,       // cart drawer open state
  },
  reducers: {
    addItem: (state, action) => {
      const product = action.payload
      const existing = state.items.find(i => i.id === product.id)
      if (existing) {
        existing.qty += 1
      } else {
        state.items.push({ ...product, qty: 1 })
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    updateQty: (state, action) => {
      const { id, qty } = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) {
        if (qty <= 0) {
          state.items = state.items.filter(i => i.id !== id)
        } else {
          item.qty = qty
        }
      }
    },
    clearCart: (state) => {
      state.items = []
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen
    },
    openCart: (state) => {
      state.isOpen = true
    },
    closeCart: (state) => {
      state.isOpen = false
    },
  },
})

// ── Selectors ────────────────────────────────────────────────
export const selectCartItems    = (state) => state.cart.items
export const selectCartCount    = (state) => state.cart.items.reduce((sum, i) => sum + i.qty, 0)
export const selectCartTotal    = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.qty * Number(i.price.replace(/[^0-9]/g, '')), 0)
export const selectCartIsOpen   = (state) => state.cart.isOpen

export const {
  addItem, removeItem, updateQty, clearCart,
  toggleCart, openCart, closeCart,
} = cartSlice.actions

export default cartSlice.reducer
