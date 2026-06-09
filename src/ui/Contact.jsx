// src/ui/Contact.jsx
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { showToast } from '../slices/uiSlice'

const DETAILS = [
  { icon: '📞', title: 'Phone',         val: '+91 98765 43210'             },
  { icon: '✉️', title: 'Email',         val: 'hello@picklekraft.in'        },
  { icon: '📍', title: 'Address',       val: 'Guntur, Andhra Pradesh 522001' },
  { icon: '🕐', title: 'Working Hours', val: 'Mon–Sat: 9 AM to 7 PM'       },
]

const SOCIALS = [
  { icon: 'fab fa-facebook-f', href: '#', label: 'Facebook'  },
  { icon: 'fab fa-instagram',  href: '#', label: 'Instagram'  },
  { icon: 'fab fa-youtube',    href: '#', label: 'YouTube'    },
  { icon: 'fab fa-whatsapp',   href: '#', label: 'WhatsApp'   },
  { icon: 'fab fa-twitter',    href: '#', label: 'Twitter'    },
]

export default function Contact() {
  const dispatch = useDispatch()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    dispatch(showToast("✅ Message sent! We'll contact you shortly."))
    setForm({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }))

  return (
    <section id="contact" className="contact section-pad">
      <div className="container">
        <div className="section-divider reveal">
          <span /><i className="fas fa-envelope" /><span />
        </div>
        <h2 className="section-title reveal">Get in Touch</h2>
        <p className="section-subtitle reveal">
          Bulk orders, gift hampers, or just want to say hello? We'd love to hear from you!
        </p>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info reveal-left">
            <h3>Let's Connect 🫙</h3>
            <p>Whether you're placing a bulk order or need help tracking your delivery — we're just a message away.</p>

            <div className="contact-details">
              {DETAILS.map((d, i) => (
                <div key={i} className="contact-detail-item">
                  <div className="contact-detail-icon">{d.icon}</div>
                  <div className="contact-detail-text">
                    <strong>{d.title}</strong>
                    <span>{d.val}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links" style={{ marginBottom: 24 }}>
              {SOCIALS.map((s, i) => (
                <a key={i} href={s.href} className="social-link" aria-label={s.label}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>

            {/* Embedded Map */}
            <div className="map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30666.68!2d80.4365!3d16.3067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35efa1543b42ad%3A0x538e03f5b94c2cb5!2sGuntur%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1681234567890"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="PickleKraft Location — Guntur, AP"
              />
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap reveal-right">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input id="contact-name" type="text" placeholder="Your name"
                    value={form.name} onChange={set('name')} required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input id="contact-phone" type="tel" placeholder="+91 XXXXX XXXXX"
                    value={form.phone} onChange={set('phone')} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input id="contact-email" type="email" placeholder="your@email.com"
                  value={form.email} onChange={set('email')} required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" placeholder="Tell us about your order or any questions..."
                  value={form.message} onChange={set('message')} required />
              </div>
              <button type="submit" className="form-submit" disabled={submitted}>
                {submitted
                  ? <><i className="fas fa-check-circle" /> Message Sent!</>
                  : <><i className="fas fa-paper-plane" /> Send Message</>
                }
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
