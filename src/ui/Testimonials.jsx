// src/ui/Testimonials.jsx
import { useState, useEffect } from 'react'

const TESTIMONIALS = [
  { id: 1, text: "The Mango Pickle is absolutely incredible! It tastes exactly like the one my grandmother used to make. Every jar brings back childhood memories. Highly recommend!", name: 'Priya Reddy',     location: 'Hyderabad, Telangana',    rating: 5, emoji: '👩'    },
  { id: 2, text: "I ordered the Chicken Pickle and Gongura combo. The quality is outstanding — fresh, aromatic, and perfectly spiced. Delivery was super fast and packaging was excellent!", name: 'Rajesh Kumar',    location: 'Bengaluru, Karnataka',    rating: 5, emoji: '👨'    },
  { id: 3, text: "My family has been ordering from here for 6 months now. The Prawn Pickle is our absolute favourite! The oil is so flavourful and the prawns are always tender. Worth every rupee!", name: 'Lakshmi Naidu',  location: 'Vijayawada, AP',          rating: 5, emoji: '🧑'    },
  { id: 4, text: "Authentic homemade taste with hygienic packaging. I gifted a set to my relatives in the US and they loved it! The Fish Pickle especially got raving reviews. Will order again!", name: 'Suresh Varma',   location: 'Chennai, Tamil Nadu',     rating: 5, emoji: '👴'    },
  { id: 5, text: "Best pickles I've ever tasted outside my hometown. The Lemon Pickle has the perfect balance of tanginess and spice. The festive combo pack is an amazing deal too!", name: 'Ananya Sharma',  location: 'Pune, Maharashtra',       rating: 5, emoji: '👩‍🦱' },
]

export default function Testimonials() {
  const [idx, setIdx] = useState(0)

  // Determine cards per slide based on viewport
  const getPerSlide = () =>
    window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3
  const [perSlide, setPerSlide] = useState(getPerSlide())
  const maxIdx = Math.ceil(TESTIMONIALS.length / perSlide) - 1

  useEffect(() => {
    const onResize = () => setPerSlide(getPerSlide())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => setIdx(p => (p >= maxIdx ? 0 : p + 1)), 5000)
    return () => clearInterval(t)
  }, [maxIdx])

  const offset = `calc(-${idx * (100 / perSlide)}% - ${idx * 24}px)`

  return (
    <section id="testimonials" className="testimonials section-pad">
      <div className="container">
        <div className="section-divider reveal">
          <span /><i className="fas fa-heart" /><span />
        </div>
        <h2 className="section-title reveal">What Our Customers Say</h2>
        <p className="section-subtitle reveal">
          Real stories from real pickle lovers — because honest taste speaks louder than words.
        </p>

        <div className="testimonials-slider reveal">
          <div className="testimonials-track" style={{ transform: `translateX(${offset})` }}>
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(t.rating)].map((_, i) => <i key={i} className="fas fa-star" />)}
                </div>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.emoji}</div>
                  <div className="testimonial-info">
                    <div className="name">{t.name}</div>
                    <div className="location">📍 {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="slider-controls">
          <button className="slider-btn" onClick={() => setIdx(p => Math.max(0, p - 1))} aria-label="Previous">
            <i className="fas fa-chevron-left" />
          </button>
          <div className="slider-dots">
            {[...Array(maxIdx + 1)].map((_, i) => (
              <button
                key={i}
                className={`slider-dot ${idx === i ? 'active' : ''}`}
                onClick={() => setIdx(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button className="slider-btn" onClick={() => setIdx(p => Math.min(maxIdx, p + 1))} aria-label="Next">
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      </div>
    </section>
  )
}
