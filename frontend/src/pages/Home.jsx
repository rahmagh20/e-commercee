import { Link } from 'react-router-dom';
import { mockProducts, categories } from '../data/mockData';
import './Home.css';

export default function Home() {
  const featuredProducts = mockProducts.slice(0, 6);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb-1"></div>
          <div className="hero-orb orb-2"></div>
          <div className="hero-orb orb-3"></div>
        </div>
        <div className="hero-content">
          <span className="hero-badge">✨ Premium Cosmetics</span>
          <h1 className="hero-title">
            Reveal Your
            <span className="gradient-text"> Natural Glow</span>
          </h1>
          <p className="hero-desc">
            Discover our curated collection of premium cosmetic products designed to enhance your natural beauty. From skincare essentials to luxury makeup.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">
              Shop Now
            </Link>
            <Link to="/products?category=Skincare" className="btn-secondary">
              Explore Skincare
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Premium Brands</span>
            </div>
            <div className="stat">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9</span>
              <span className="stat-label">Star Rating</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-frame">
            <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" alt="Beautiful cosmetics" />
          </div>
          <div className="floating-card card-1">
            <span>💖</span>
            <span>100% Natural</span>
          </div>
          <div className="floating-card card-2">
            <span>🌿</span>
            <span>Cruelty Free</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {categories.filter(c => c !== "All").map((category, index) => (
              <Link 
                to={`/products?category=${category}`} 
                key={category}
                className="category-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="category-icon">
                  {category === 'Skincare' && '🧴'}
                  {category === 'Makeup' && '💄'}
                  {category === 'Haircare' && '💇'}
                  {category === 'Fragrance' && '🌸'}
                </div>
                <h3>{category}</h3>
                <p>Explore {category.toLowerCase()} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-desc">Discover our most loved products</p>
          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <Link 
                to={`/product/${product.id}`} 
                key={product.id}
                className="product-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-category">{product.category}</span>
                  <div className="product-overlay">
                    <button className="quick-view">Quick View</button>
                  </div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-desc">{product.description.slice(0, 60)}...</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button className="add-btn">+ Add</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="view-all">
            <Link to="/products" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💯</div>
              <h3>100% Authentic</h3>
              <p>Guaranteed genuine products</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Always here to help</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Beautiful</h2>
            <p>Subscribe to our newsletter for exclusive offers and beauty tips</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
