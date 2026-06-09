import { useEffect } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import store from './slices/store'
import { selectToast, clearToast, setScrolled, setActiveSection } from './slices/uiSlice'

import Navbar       from './ui/Navbar'
import Hero         from './ui/Hero'
import About        from './ui/About'
import Products     from './ui/Products'
import PromoBanner  from './ui/PromoBanner'
import Gallery      from './ui/Gallery'
import Testimonials from './ui/Testimonials'
import Contact      from './ui/Contact'
import Footer       from './ui/Footer'
import CartDrawer   from './ui/CartDrawer'

import './styles/global.css'
import './styles/navbar.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/cart.css'

// Inner component to access Redux state
function AppContent() {
  const dispatch = useDispatch()
  const toast = useSelector(selectToast)

  useEffect(() => {
    const onScroll = () => {
      dispatch(setScrolled(window.scrollY > 60))
      // active nav
      const sections = ['home', 'about', 'products', 'gallery', 'testimonials', 'contact']
      for (const sec of sections.reverse()) {
        const el = document.getElementById(sec)
        if (el && window.scrollY >= el.offsetTop - 100) {
          dispatch(setActiveSection(sec))
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [dispatch])

  // Scroll reveal setup
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Auto-clear toast
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => dispatch(clearToast()), 3000)
      return () => clearTimeout(t)
    }
  }, [toast, dispatch])

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />

      {/* Global Toast */}
      {toast && (
        <div className="toast-container">
          <div className="toast">{toast.message}</div>
        </div>
      )}

      <Navbar />
      <CartDrawer />
      <Hero />
      <About />
      <Products />
      <PromoBanner />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}
