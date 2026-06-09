// src/slices/store.js
// Redux store wiring — combines all slices

import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import uiReducer   from './uiSlice'

const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui:   uiReducer,
  },
})

export default store
