import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { productsService } from '../api/services';
import { useCart } from '../context/useCart';
import './Products.css';

// Get unique categories from products
const getCategories = (products) => {
  const categories = ['All', ...new Set(products.map(p => p.category))];
  return categories;
};

export default function Products() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const { addToCart } = useCart();

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsService.getAll();
        setProducts(data);
        setCategories(getCategories(data));
      } catch (err) {
        console.error('Failed to load products:', err);
      }
    };
    fetchProducts();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let productsCopy = [...products];

    // Filter by category
    if (selectedCategory !== 'All') {
      productsCopy = productsCopy.filter(p => p.category === selectedCategory);
    }

    // Filter by price
    productsCopy = productsCopy.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by search
    if (searchTerm) {
      productsCopy = productsCopy.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        productsCopy.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        productsCopy.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        productsCopy.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    queueMicrotask(() => setFilteredProducts(productsCopy));
  }, [selectedCategory, priceRange, searchTerm, sortBy, products]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>All Products</h1>
        <p>Discover our complete collection of premium cosmetics</p>
      </div>

      <div className="products-container">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar">
          <div className="filter-section">
            <h3>Search</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span>🔍</span>
            </div>
          </div>

          <div className="filter-section">
            <h3>Categories</h3>
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
<span className="count">
                    {category === 'All' 
                      ? products.length 
                      : products.filter(p => p.category === category).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Price Range</h3>
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, Number(e.target.value)])}
              />
              <div className="price-labels">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>

          <button 
            className="clear-filters"
            onClick={() => {
              setSelectedCategory('All');
              setPriceRange([0, 100]);
              setSearchTerm('');
            }}
          >
            Clear All Filters
          </button>
        </aside>

        {/* Products Grid */}
        <div className="products-main">
          <div className="products-toolbar">
            <p className="results-count">
              Showing {filteredProducts.length} products
            </p>
            <div className="sort-dropdown">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <Link to={`/product/${product.id}`} className="product-image">
                    <img src={product.image} alt={product.name} />
                    <span className="product-badge">{product.category}</span>
                  </Link>
                  <div className="product-details">
                    <h3>{product.name}</h3>
                    <p className="product-desc">{product.description.slice(0, 80)}...</p>
                    <div className="product-meta">
                      <span className="product-price">${product.price.toFixed(2)}</span>
                      <span className={`stock ${product.stock > 20 ? 'in-stock' : 'low-stock'}`}>
                        {product.stock > 20 ? 'In Stock' : `Only ${product.stock} left`}
                      </span>
                    </div>
                    <button 
                      className="add-to-cart"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
