import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsService } from '../api/services';
import { useCart } from '../context/useCart';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productsService.getById(id);
        setProduct(data);
        
        // Fetch related products
        const allProducts = await productsService.getAll();
        const related = allProducts
          .filter(p => p.category === data.category && p._id !== data._id)
          .slice(0, 4);
        setRelatedProducts(related);
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="product-detail">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="product-container">
        {/* Image Gallery */}
        <div className="product-gallery">
          <div className="main-image">
            <img 
              src={product.images?.[selectedImage] || product.image} 
              alt={product.name} 
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="thumbnail-list">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          
          <div className="price-section">
            <span className="price">${product.price?.toFixed(2)}</span>
            <span className={`stock ${product.stock > 20 ? 'in-stock' : 'low-stock'}`}>
              {product.stock > 20 ? 'In Stock' : `Only ${product.stock} left`}
            </span>
          </div>

          <p className="description">{product.description}</p>

          <div className="quantity-section">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                −
              </button>
              <span>{quantity}</span>
              <button 
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
          </div>

          <div className="action-buttons">
            <button className="add-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="wishlist-btn">
              ♥ Add to Wishlist
            </button>
          </div>

          <div className="product-features">
            <div className="feature">
              <span>🚚</span>
              <div>
                <h4>Free Shipping</h4>
                <p>On orders over $50</p>
              </div>
            </div>
            <div className="feature">
              <span>↩️</span>
              <div>
                <h4>Easy Returns</h4>
                <p>30-day return policy</p>
              </div>
            </div>
            <div className="feature">
              <span>💯</span>
              <div>
                <h4>100% Authentic</h4>
                <p>Guaranteed genuine products</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="related-products">
        <h2>You May Also Like</h2>
        <div className="related-grid">
          {relatedProducts.map(p => (
            <Link key={p._id} to={`/product/${p._id}`} className="related-card">
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <span className="price">${p.price?.toFixed(2)}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
