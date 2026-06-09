// src/ui/Navbar.jsx
import { useDispatch, useSelector } from 'react-redux'
import {
  selectScrolled, selectMenuOpen, selectActiveSection,
  toggleMenu, closeMenu, setActiveSection,
} from '../slices/uiSlice'
import { selectCartCount, toggleCart } from '../slices/cartSlice'

const navLinks = ['home', 'about', 'products', 'gallery', 'testimonials', 'contact']

const scrollTo = (id, dispatch) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  dispatch(closeMenu())
  dispatch(setActiveSection(id))
}

export default function Navbar() {
  const dispatch     = useDispatch()
  const scrolled     = useSelector(selectScrolled)
  const menuOpen     = useSelector(selectMenuOpen)
  const activeSection = useSelector(selectActiveSection)
  const cartCount    = useSelector(selectCartCount)

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); scrollTo('home', dispatch) }}>
            <div className="logo-icon">🫙</div>
            <div className="logo-text">
              <span className="logo-name">PickleKraft</span>
              <span className="logo-tagline">Homemade · Premium · Fresh</span>
            </div>
          </a>

          <ul className="nav-links">
            {navLinks.map(link => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className={`${activeSection === link ? 'active' : ''} ${link === 'contact' ? 'nav-cta' : ''}`}
                  onClick={e => { e.preventDefault(); scrollTo(link, dispatch) }}
                >
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
              </li>
            ))}
            {/* Cart icon */}
            <li style={{ position: 'relative' }}>
              <a href="#cart" style={{ padding: '8px 14px' }}
                onClick={e => { e.preventDefault(); dispatch(toggleCart()) }}>
                <i className="fas fa-shopping-basket" />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </a>
            </li>
          </ul>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => dispatch(toggleMenu())}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <a key={link} href={`#${link}`} onClick={e => { e.preventDefault(); scrollTo(link, dispatch) }}>
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </a>
        ))}
      </div>
    </>
  )
}
