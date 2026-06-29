import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addItemToCart, user } = useApp();
  const [adding, setAdding] = useState(false);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevents clicking the link container
    if (!user) {
      navigate('/login');
      return;
    }

    setAdding(true);
    setMsg('');
    try {
      await addItemToCart(product.id, 1);
      setMsg('Added!');
      setTimeout(() => setMsg(''), 2000);
    } catch (err) {
      console.error(err);
      setMsg('Error');
      setTimeout(() => setMsg(''), 2000);
    } finally {
      setAdding(false);
    }
  };

  const getImageUrl = () => {
    // If backend has image date in database
    if (product.imageDate) {
      return `/product/${product.id}/image`;
    }
    // If backend returns imageName for static images
    if (product.imageName) {
      return `/images/${product.imageName}`;
    }
    if (product.imageUrl) {
      return product.imageUrl;
    }
    return 'https://via.placeholder.com/300?text=No+Image';
  };

  const inStock = product.stockQuantity > 0;

  return (
    <div className="product-card fade-in">
      <Link to={`/products/${product.id}`} className="product-card-image-link">
        <div className="product-card-image-container">
          <img 
            src={getImageUrl()} 
            alt={product.name} 
            className="product-card-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/300?text=Product+Image';
            }}
          />
          {!inStock && <div className="out-of-stock-badge">Out of Stock</div>}
        </div>
      </Link>

      <div className="product-card-info">
        <span className="product-card-category">{product.category || 'Product'}</span>
        <h3 className="product-card-title" title={product.name}>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        
        <p className="product-card-description">
          {product.description ? (
            product.description.length > 80 
              ? `${product.description.substring(0, 80)}...` 
              : product.description
          ) : 'No description available.'}
        </p>

        <div className="product-card-brand-stock">
          <span className="product-brand">Brand: <strong>{product.brand || 'Generic'}</strong></span>
          <span className={`product-stock ${inStock ? 'in' : 'out'}`}>
            {inStock ? `${product.stockQuantity} Left` : 'Sold Out'}
          </span>
        </div>

        <div className="product-card-footer">
          <span className="product-card-price">${product.price?.toFixed(2)}</span>
          <div className="product-card-buttons">
            <Link to={`/products/${product.id}`} className="btn-card-icon" title="View Details">
              <Eye size={18} />
            </Link>
            <button 
              onClick={handleAddToCart} 
              disabled={adding || !inStock}
              className={`btn-card-primary ${msg === 'Added!' ? 'success' : ''}`}
            >
              <ShoppingBag size={16} />
              <span>{msg || (adding ? 'Adding...' : 'Add to Cart')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
