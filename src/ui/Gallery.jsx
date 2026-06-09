// src/ui/Gallery.jsx
const ITEMS = [
  { img: '/mango_pickle.png',   label: 'Mango Pickle',        emoji: '🥭' },
  { img: '/chicken_pickle.png', label: 'Spice Blend',          emoji: '🌶️' },
  { img: '/about_img.png',      label: 'Traditional Kitchen',  emoji: '👨‍🍳' },
  { img: '/prawn_pickle.png',   label: 'Prawn Pickle',         emoji: '🦐' },
  { img: '/gongura_pickle.png', label: 'Gongura Pickle',       emoji: '🌿' },
  { img: '/hero_bg.png',        label: 'Our Collection',       emoji: '🫙' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery section-pad">
      <div className="container">
        <div className="section-divider reveal">
          <span /><i className="fas fa-images" /><span />
        </div>
        <h2 className="section-title reveal">Our Gallery</h2>
        <p className="section-subtitle reveal">
          A glimpse into our traditional kitchen, premium ingredients, and the art of pickle-making.
        </p>

        <div className="gallery-grid">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className={`gallery-item reveal reveal-delay-${(i % 3) + 1}`}
            >
              {item.img
                ? <img src={item.img} alt={item.label} />
                : (
                  <div className="gallery-placeholder">
                    <span style={{ fontSize: '3rem' }}>{item.emoji}</span>
                    <span style={{ fontSize: '0.85rem' }}>{item.label}</span>
                  </div>
                )
              }
              <div className="gallery-overlay">🔍</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
