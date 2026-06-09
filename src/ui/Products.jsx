// src/ui/Products.jsx
import { useDispatch } from 'react-redux'
import { addItem } from '../slices/cartSlice'
import { showToast } from '../slices/uiSlice'

export const PRODUCTS = [
  { id: 1, name: 'Mango Pickle',   desc: 'Sun-dried raw mangoes in a rich blend of mustard, fenugreek, and fiery red chilies — a timeless classic.', price: '₹249', size: '500g Jar', rating: 4.9, reviews: 324, badge: 'Best Seller', img: '/mango_pickle.png',   emoji: '🥭' },
  { id: 2, name: 'Chicken Pickle', desc: 'Tender chicken slow-cooked in aromatic spices and sesame oil. A non-veg delicacy loved across households.',   price: '₹349', size: '500g Jar', rating: 4.8, reviews: 218, badge: 'Popular',     img: '/chicken_pickle.png', emoji: '🍗' },
  { id: 3, name: 'Prawn Pickle',   desc: 'Fresh coastal prawns marinated in traditional Andhra-style spice masala with a tangy, bold kick.',            price: '₹399', size: '500g Jar', rating: 4.7, reviews: 156, badge: 'Premium',     img: '/prawn_pickle.png',  emoji: '🦐' },
  { id: 4, name: 'Fish Pickle',    desc: 'Tender fish fillets preserved in turmeric, ginger, and red chili oil — a coastal heritage recipe.',           price: '₹379', size: '500g Jar', rating: 4.6, reviews: 142, badge: 'Fresh',       img: null,                 emoji: '🐟' },
  { id: 5, name: 'Gongura Pickle', desc: 'Tangy sorrel leaves blended with garlic, green chilies, and sesame — an authentic Andhra treasure.',          price: '₹279', size: '500g Jar', rating: 4.8, reviews: 287, badge: 'Veg',         img: '/gongura_pickle.png',emoji: '🌿' },
  { id: 6, name: 'Lemon Pickle',   desc: 'Whole lemons pickled with mustard seeds, turmeric and red chili — bursting with tangy, zesty flavour.',       price: '₹219', size: '500g Jar', rating: 4.7, reviews: 198, badge: 'Classic',     img: null,                 emoji: '🍋' },
]

const Stars = ({ rating }) => (
  <div className="stars">
    {[1,2,3,4,5].map(i => (
      <i key={i} className={
        i <= Math.floor(rating) ? 'fas fa-star' :
        i - 0.5 <= rating      ? 'fas fa-star-half-alt' :
                                  'far fa-star'
      } />
    ))}
  </div>
)

function ProductCard({ product, onAdd }) {
  return (
    <div className={`product-card reveal reveal-delay-${(product.id % 3) + 1}`}>
      <div className="product-img-wrapper">
        {product.img
          ? <img src={product.img} alt={product.name} />
          : <div className="product-img-placeholder">{product.emoji}</div>
        }
        <div className="product-overlay">
          <button className="product-overlay-btn" onClick={() => onAdd(product)}>
            <i className="fas fa-shopping-cart" /> Add to Cart
          </button>
        </div>
        <div className="product-badge">{product.badge}</div>
      </div>

      <div className="product-body">
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.desc}</div>
        <div className="product-rating">
          <Stars rating={product.rating} />
          <span className="count">{product.rating} ({product.reviews} reviews)</span>
        </div>
        <div className="product-footer">
          <div className="product-price">
            <span className="price-current">{product.price}</span>
            <span className="price-size">{product.size}</span>
          </div>
          <button
            className="product-add-btn"
            onClick={() => onAdd(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <i className="fas fa-plus" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const dispatch = useDispatch()

  const handleAdd = (product) => {
    dispatch(addItem({ id: product.id, name: product.name, price: product.price, emoji: product.emoji }))
    dispatch(showToast(`🛒 ${product.name} added to cart!`))
  }

  return (
    <section id="products" className="products section-pad">
      <div className="container">
        <div className="section-divider reveal">
          <span /><i className="fas fa-pepper-hot" /><span />
        </div>
        <h2 className="section-title reveal">Our Signature Pickles</h2>
        <p className="section-subtitle reveal">
          Handcrafted with love, each variety tells a story of tradition, taste, and quality you can trust.
        </p>

        <div className="products-grid">
          {PRODUCTS.map(p => (
            <ProductCard key={p.id} product={p} onAdd={handleAdd} />
          ))}
        </div>
      </div>
    </section>
  )
}
