// src/ui/Footer.jsx
const navLinks = ['home', 'about', 'products', 'gallery', 'testimonials', 'contact']
const products = [
  { id: 1, name: 'Mango Pickle' },
  { id: 2, name: 'Chicken Pickle' },
  { id: 3, name: 'Prawn Pickle' },
  { id: 4, name: 'Fish Pickle' },
  { id: 5, name: 'Gongura Pickle' },
  { id: 6, name: 'Lemon Pickle' },
]

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand footer-col">
            <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); scrollTo('home') }} style={{ marginBottom: 0 }}>
              <div className="logo-icon">🫙</div>
              <div className="logo-text">
                <span className="logo-name">PickleKraft</span>
                <span className="logo-tagline">Homemade · Premium · Fresh</span>
              </div>
            </a>
            <p>Bringing authentic homemade flavours to your table — crafted with tradition, love, and the finest ingredients since 2010.</p>
            <div className="footer-social">
              {[
                { icon: 'fab fa-facebook-f', href: '#' },
                { icon: 'fab fa-instagram', href: '#' },
                { icon: 'fab fa-youtube', href: '#' },
                { icon: 'fab fa-whatsapp', href: '#' },
              ].map((s, i) => (
                <a key={i} href={s.href} className="social-link" style={{ width: 38, height: 38 }} aria-label={s.icon}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {navLinks.map(link => (
                <li key={link}>
                  <a href={`#${link}`} onClick={e => { e.preventDefault(); scrollTo(link) }}>
                    <i className="fas fa-chevron-right" />
                    {link.charAt(0).toUpperCase() + link.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h4>Our Pickles</h4>
            <ul className="footer-links">
              {products.map(p => (
                <li key={p.id}>
                  <a href="#products" onClick={e => { e.preventDefault(); scrollTo('products') }}>
                    <i className="fas fa-chevron-right" /> {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col">
            <h4>Newsletter</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: 16 }}>
              Subscribe to get exclusive offers, seasonal recipes, and new pickle launches straight to your inbox.
            </p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" id="newsletter-email" />
              <button type="button" onClick={() => alert('🎉 Thanks for subscribing!')} aria-label="Subscribe">
                <i className="fas fa-arrow-right" />
              </button>
            </div>
            <p className="newsletter-note">✅ No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>© 2025 <span>PickleKraft</span>. All rights reserved. Made with ❤️ in Andhra Pradesh.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
