// src/ui/About.jsx
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const FEATURES = [
  { icon: '🌿', title: 'No Preservatives',    desc: '100% natural ingredients'    },
  { icon: '🧼', title: 'Hygienic Preparation', desc: 'FSSAI certified kitchen'     },
  { icon: '📦', title: 'Sealed Fresh',          desc: 'Airtight quality packaging'  },
  { icon: '🚚', title: 'Pan-India Delivery',    desc: 'Ships within 24 hours'       },
]

export default function About() {
  return (
    <section id="about" className="about section-pad">
      <div className="container">
        <div className="about-grid">

          {/* Image column */}
          <div className="about-img-wrapper reveal-left">
            <div className="about-img-float">🌶️</div>
            <div className="about-img-frame">
              <img src="/about_img.png" alt="Traditional homemade pickle preparation" />
            </div>
            <div className="about-img-badge">
              <span className="badge-num">15</span>
              <span className="badge-label">Years of Tradition</span>
            </div>
          </div>

          {/* Text column */}
          <div className="about-content reveal-right">
            <div className="about-tag">
              <i className="fas fa-leaf" /> Our Story
            </div>

            <h2>Crafted with Love, <em>Preserved with Tradition</em></h2>

            <p>
              It all began in a humble kitchen in Andhra Pradesh, where our founder's mother
              prepared pickles using age-old family recipes passed down through generations.
              What started as a labour of love has grown into a trusted brand loved by
              thousands across India.
            </p>
            <p>
              Every jar of PickleKraft is prepared in small batches using the freshest seasonal
              produce, hand-ground spices, and cold-pressed sesame oil — ensuring that each
              spoonful carries the warmth of authentic homemade goodness.
            </p>

            <div className="about-features">
              {FEATURES.map((f, i) => (
                <div key={i} className="about-feature">
                  <div className="feat-icon">{f.icon}</div>
                  <div className="feat-text">
                    <strong>{f.title}</strong>
                    <span>{f.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <a href="#products" className="btn-primary" onClick={e => { e.preventDefault(); scrollTo('products') }}>
              <i className="fas fa-jar" /> Explore Products
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
