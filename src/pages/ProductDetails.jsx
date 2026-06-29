import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import productApi from '../api/productApi';
import ProductCard from '../components/ProductCard';
import { ShoppingBag, ArrowLeft, Check, X, Calendar, Tag, Layers, RefreshCw } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItemToCart, user } = useApp();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchProductAndRelated = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch current product
      const productData = await productApi.getProductById(id);
      if (!productData || !productData.id) {
        throw new Error('Product not found');
      }
      setProduct(productData);

      // Fetch related products (same category)
      const allProducts = await productApi.getAllProducts();
      const filtered = allProducts
        .filter(p => p.id !== productData.id && p.category && p.category.toLowerCase() === productData.category?.toLowerCase())
        .slice(0, 4);
      setRelatedProducts(filtered);
    } catch (err) {
      console.error(err);
      setError('Product details could not be loaded.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductAndRelated();
    setQuantity(1); // Reset quantity on page navigation
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setAdding(true);
    setMsg('');
    try {
      await addItemToCart(product.id, quantity);
      setMsg('Added to Cart!');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      console.error(err);
      setMsg('Failed to add item');
      setTimeout(() => setMsg(''), 3000);
    } finally {
      setAdding(false);
    }
  };

  const getImageUrl = () => {
    if (!product) return '';
    if (product.imageDate) {
      return `/product/${product.id}/image`;
    }
    if (product.imageName) {
      return `/images/${product.imageName}`;
    }
    if (product.imageUrl) {
      return product.imageUrl;
    }
    return 'https://via.placeholder.com/600x450?text=No+Image';
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container error-page-container fade-in">
        <div className="error-card">
          <h2>Oops!</h2>
          <p>{error || 'Product details not found.'}</p>
          <div className="error-actions">
            <Link to="/products" className="btn-primary">
              <ArrowLeft size={16} /> Back to Products
            </Link>
            <button onClick={fetchProductAndRelated} className="btn-secondary">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inStock = product.stockQuantity > 0;
  const formattedPrice = product.price ? product.price.toFixed(2) : '0.00';
  const releaseDateString = product.releaseDate 
    ? new Date(product.releaseDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Unknown';

  return (
    <div className="container product-details-page fade-in">
      {/* Breadcrumb / Back Link */}
      <div className="details-header-nav">
        <Link to="/products" className="back-to-products-link">
          <ArrowLeft size={16} /> Back to All Products
        </Link>
      </div>

      <div className="product-details-grid">
        {/* Product Image Section */}
        <div className="details-image-gallery">
          <div className="details-main-image-container">
            <img 
              src={getImageUrl()} 
              alt={product.name} 
              className="details-main-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/600x450?text=Product+Image';
              }}
            />
            {!inStock && <div className="details-out-of-stock-overlay">Out of Stock</div>}
          </div>
        </div>

        {/* Product Details Section */}
        <div className="details-info-section">
          <div className="details-category-brand">
            <span className="details-category-badge">
              <Tag size={12} /> {product.category || 'Lifestyle'}
            </span>
            <span className="details-brand-badge">
              <Layers size={12} /> {product.brand || 'Generic'}
            </span>
          </div>

          <h1 className="details-title">{product.name}</h1>
          
          <div className="details-price-stock">
            <span className="details-price">${formattedPrice}</span>
            <div className={`details-stock-status ${inStock ? 'in-stock' : 'out-of-stock'}`}>
              {inStock ? (
                <>
                  <Check size={16} />
                  <span>In Stock ({product.stockQuantity} available)</span>
                </>
              ) : (
                <>
                  <X size={16} />
                  <span>Out of Stock</span>
                </>
              )}
            </div>
          </div>

          <hr className="details-divider" />

          <div className="details-description">
            <h3>Description</h3>
            <p>{product.description || 'No description available for this premium product.'}</p>
          </div>

          <div className="details-meta-specs">
            <div className="spec-item">
              <Calendar size={16} />
              <div>
                <strong>Released Date</strong>
                <span>{releaseDateString}</span>
              </div>
            </div>
          </div>

          <hr className="details-divider" />

          {/* Add to Cart Actions */}
          {inStock && (
            <div className="details-cart-actions">
              <div className="quantity-adjuster-container">
                <label>Qty:</label>
                <div className="quantity-adjuster">
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    disabled={quantity <= 1 || adding}
                  >
                    -
                  </button>
                  <span className="quantity-display">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(prev => Math.min(product.stockQuantity, prev + 1))}
                    disabled={quantity >= product.stockQuantity || adding}
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                onClick={handleAddToCart}
                disabled={adding}
                className={`btn-add-to-cart-details ${msg.includes('Added') ? 'success' : ''}`}
              >
                <ShoppingBag size={20} />
                <span>{msg || (adding ? 'Adding...' : 'Add to Cart')}</span>
              </button>
            </div>
          )}

          {!inStock && (
            <div className="details-out-of-stock-alert">
              This product is currently out of stock. Please check back later or browse other arrivals.
            </div>
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <div className="section-header">
            <h2>Related Products</h2>
          </div>
          <div className="products-cards-grid">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
