import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import productApi from '../api/productApi';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHomeProducts = async () => {
      try {
        const data = await productApi.getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError('Could not load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchHomeProducts();
  }, []);

  // Filter lists for featured and new arrivals
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(-4).reverse();

  const categories = [
    { name: 'Mobiles', icon: '📱', color: '#e0f2fe' },
    { name: 'Laptops', icon: '💻', color: '#f0fdf4' },
    { name: 'Headphones', icon: '🎧', color: '#faf5ff' },
    { name: 'Smartwatches', icon: '⌚', color: '#fff7ed' },
    { name: 'Shoes', icon: '👟', color: '#fff1f2' },
    { name: 'Clothing', icon: '👕', color: '#ecfeff' }
  ];

  return (
    <div className="home-page fade-in">
      {/* Hero Banner Section */}
      <section className="hero-banner">
        <div className="container hero-content-wrapper">
          <div className="hero-text-content">
            <span className="hero-badge">Special Offer - Up to 40% Off</span>
            <h1>Discover Premium Tech & Lifestyle Essentials</h1>
            <p>Elevate your workspace and lifestyle with our handpicked collection of high-performance devices, accessories, and apparel.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary-hero">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn-secondary-hero">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-visual-content">
            {/* An abstract styled card illustrating premium items */}
            <div className="hero-promo-card">
              <div className="promo-badge">HOT DEAL</div>
              <img 
                src="/images/macbook_air.jpg" 
                alt="Macbook Promo" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="promo-details">
                <h3>MacBook Air M3</h3>
                <p>Starting at $1099.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-badges-section">
        <div className="container trust-badges-grid">
          <div className="trust-badge-item">
            <div className="badge-icon"><Truck size={24} /></div>
            <div>
              <h4>Free Shipping</h4>
              <p>On all orders above $50</p>
            </div>
          </div>
          <div className="trust-badge-item">
            <div className="badge-icon"><ShieldCheck size={24} /></div>
            <div>
              <h4>Secure Payments</h4>
              <p>100% SSL protected checkout</p>
            </div>
          </div>
          <div className="trust-badge-item">
            <div className="badge-icon"><RotateCcw size={24} /></div>
            <div>
              <h4>Easy Returns</h4>
              <p>30 days return window policy</p>
            </div>
          </div>
          <div className="trust-badge-item">
            <div className="badge-icon"><Star size={24} /></div>
            <div>
              <h4>Top Rated Shop</h4>
              <p>4.9/5 stars customer reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Categories */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <Link to="/products" className="view-all-link">Browse All <ArrowRight size={14} /></Link>
          </div>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <Link 
                to={`/products?category=${cat.name}`} 
                key={idx} 
                className="category-card"
                style={{ '--cat-bg': cat.color }}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/products" className="view-all-link">View All <ArrowRight size={14} /></Link>
          </div>

          {loading ? (
            <div className="spinner-container">
              <div className="spinner"></div>
            </div>
          ) : error ? (
            <div className="error-message-box">{error}</div>
          ) : (
            <div className="products-grid-home">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Offers Banner Section */}
      <section className="offers-banner">
        <div className="container offers-content">
          <div className="offers-inner">
            <div className="offer-tag">LIMITLESS GAMING</div>
            <h2>Get Your Next Gaming Setup Upgrade</h2>
            <p>Elevate your high-speed matches with advanced tactile mechanical keyboards and precision mice. Buy them together and save 15% immediately.</p>
            <div className="offer-timer">
              <Link to="/products?category=Keyboards" className="btn-accent-offer">Explore Upgrades</Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="new-arrivals-section">
        <div className="container">
          <div className="section-header">
            <h2>New Arrivals</h2>
            <Link to="/products" className="view-all-link">View All <ArrowRight size={14} /></Link>
          </div>

          {loading ? (
            <div className="spinner-container">
              <div className="spinner"></div>
            </div>
          ) : error ? (
            <div className="error-message-box">{error}</div>
          ) : (
            <div className="products-grid-home">
              {newArrivals.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
