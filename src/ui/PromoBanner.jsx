// src/ui/PromoBanner.jsx
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const PROMOS = [
  { icon: '🚚', title: 'Free Delivery',    sub: 'On orders above ₹599'      },
  { icon: '🎉', title: 'Festive Offers',   sub: 'Up to 30% off this season' },
  { icon: '🌿', title: 'Fresh Batches',    sub: 'Made fresh every week'      },
]

export default function PromoBanner() {
  return (
    <div className="promo-banner">
      <div className="container">
        <div className="promo-inner">
          <div className="promo-items">
            {PROMOS.map((item, i) => (
              <div key={i} className="promo-item">
                <div className="promo-icon">{item.icon}</div>
                <div className="promo-text">
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
          <a
            href="#products"
            className="promo-cta"
            onClick={e => { e.preventDefault(); scrollTo('products') }}
          >
            Shop Now <i className="fas fa-arrow-right" />
          </a>
        </div>
      </div>
    </div>
  )
}
