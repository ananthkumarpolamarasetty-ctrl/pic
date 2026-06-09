// src/ui/Hero.jsx
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const MARQUEE_ITEMS = [
  '🚚 Free Delivery Above ₹599', '🌶️ 100% Natural Spices', '🫙 No Preservatives',
  '🏆 Award Winning Recipes', '❄️ Fresh Ingredients Daily',
  '💝 Gift Hampers Available', '⚡ Same Day Dispatch', '🌿 Traditional Methods',
]

export default function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay-pattern" />

        {/* Floating particles */}
        <div className="particles-container">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${10 + i * 7}%`,
              width:  `${4 + (i % 3) * 3}px`,
              height: `${4 + (i % 3) * 3}px`,
              background: ['rgba(192,57,43,0.6)', 'rgba(230,126,34,0.5)', 'rgba(241,196,15,0.4)'][i % 3],
              animationDuration: `${8 + i}s`,
              animationDelay:    `${i * 0.8}s`,
            }} />
          ))}
        </div>

        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fas fa-award" style={{ animation: 'spin-slow 8s linear infinite' }} />
              <span>Award-Winning Homemade Pickles Since 2010</span>
            </div>

            <h1>
              Authentic Homemade <span className="highlight">Pickles</span>{' '}
              Delivered Fresh to Your Doorstep
            </h1>

            <p className="hero-desc">
              Handcrafted with traditional family recipes, the finest seasonal ingredients,
              and natural spices — no preservatives, no shortcuts. Just pure, honest flavour
              in every jar.
            </p>

            <div className="hero-actions">
              <a href="#products" className="btn-primary" onClick={e => { e.preventDefault(); scrollTo('products') }}>
                <i className="fas fa-shopping-cart" /> Order Now
              </a>
              <a href="#about" className="btn-outline" onClick={e => { e.preventDefault(); scrollTo('about') }}>
                <i className="fas fa-play-circle" /> Our Story
              </a>
            </div>

            <div className="hero-stats">
              {[
                { number: '15K+', label: 'Happy Customers' },
                { number: '20+',  label: 'Pickle Varieties' },
                { number: '15',   label: 'Years of Craft'   },
                { number: '4.9★', label: 'Avg Rating'       },
              ].map((s, i) => (
                <div key={i} className="hero-stat">
                  <div className="number">{s.number}</div>
                  <div className="label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[...Array(2)].map((_, r) =>
            MARQUEE_ITEMS.map((item, i) => (
              <div key={`${r}-${i}`} className="marquee-item">
                <span>{item}</span>
                <span style={{ color: 'rgba(255,255,255,0.4)', margin: '0 8px' }}>✦</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}
