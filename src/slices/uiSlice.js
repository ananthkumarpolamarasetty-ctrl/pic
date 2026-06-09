// src/slices/uiSlice.js
// Manages global UI state: toast notifications, mobile menu, active section

import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    toast: null,           // { message, type }
    menuOpen: false,       // mobile nav
    activeSection: 'home', // highlighted nav link
    scrolled: false,       // navbar scroll state
  },
  reducers: {
    showToast: (state, action) => {
      // payload: string or { message, type }
      state.toast = typeof action.payload === 'string'
        ? { message: action.payload, type: 'default' }
        : action.payload
    },
    clearToast: (state) => {
      state.toast = null
    },
    toggleMenu: (state) => {
      state.menuOpen = !state.menuOpen
    },
    closeMenu: (state) => {
      state.menuOpen = false
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload
    },
    setScrolled: (state, action) => {
      state.scrolled = action.payload
    },
  },
})

// ── Selectors ────────────────────────────────────────────────
export const selectToast         = (state) => state.ui.toast
export const selectMenuOpen      = (state) => state.ui.menuOpen
export const selectActiveSection = (state) => state.ui.activeSection
export const selectScrolled      = (state) => state.ui.scrolled

export const {
  showToast, clearToast, toggleMenu, closeMenu,
  setActiveSection, setScrolled,
} = uiSlice.actions

export default uiSlice.reducer
