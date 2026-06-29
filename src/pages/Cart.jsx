import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, CheckCircle, RefreshCw, ShoppingCart } from 'lucide-react';

const Cart = () => {
  const { cart, updateCartItemQty, removeCartItem, clearCart } = useApp();
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getImageUrl = (product) => {
    if (product.imageDate) {
      return `/product/${product.id}/image`;
    }
    if (product.imageName) {
      return `/images/${product.imageName}`;
    }
    if (product.imageUrl) {
      return product.imageUrl;
    }
    return 'https://via.placeholder.com/150?text=No+Image';
  };

  const handleQtyChange = async (item, change) => {
    const newQty = item.quantity + change;
    await updateCartItemQty(item.id, newQty);
  };

  const handleRemove = async (cartId) => {
    await removeCartItem(cartId);
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      // Simulate API lag
      await new Promise(resolve => setTimeout(resolve, 1500));
      await clearCart();
      setOrderPlaced(true);
    } catch (err) {
      console.error("Checkout failed:", err);
    } finally {
      setCheckingOut(false);
    }
  };

  const subtotal = calculateSubtotal();
  const shipping = subtotal > 50 || subtotal === 0 ? 0.00 : 10.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (orderPlaced) {
    return (
      <div className="container cart-success-page fade-in">
        <div className="success-card">
          <div className="success-icon-container">
            <CheckCircle size={60} className="success-icon" />
          </div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with NexShop. Your order is being processed and you will receive a tracking link via email soon.</p>
          <Link to="/products" className="btn-success-home">
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container empty-cart-page fade-in">
        <div className="empty-cart-card">
          <div className="empty-cart-icon">
            <ShoppingCart size={64} />
          </div>
          <h2>Your Cart is Empty</h2>
          <p>Explore our premium collection of devices, accessories, and apparel to add items here.</p>
          <Link to="/products" className="btn-primary-empty">
            Browse Products <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page-container fade-in">
      <div className="cart-page-header">
        <h2>Your Shopping Cart</h2>
        <p>You have {cart.reduce((sum, item) => sum + item.quantity, 0)} items in your cart</p>
      </div>

      <div className="cart-layout">
        {/* Cart Items List */}
        <div className="cart-items-section">
          {cart.map((item) => (
            <div key={item.id} className="cart-item-card">
              <div className="cart-item-image-container">
                <img 
                  src={getImageUrl(item.product)} 
                  alt={item.product.name} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/150?text=Product';
                  }}
                />
              </div>
              
              <div className="cart-item-info">
                <span className="cart-item-category">{item.product.category}</span>
                <h3 className="cart-item-title">
                  <Link to={`/products/${item.product.id}`}>{item.product.name}</Link>
                </h3>
                <span className="cart-item-brand">Brand: <strong>{item.product.brand || 'Generic'}</strong></span>
                <span className="cart-item-price-unit">${item.product.price?.toFixed(2)} each</span>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-adjuster">
                  <button 
                    onClick={() => handleQtyChange(item, -1)} 
                    disabled={checkingOut}
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button 
                    onClick={() => handleQtyChange(item, 1)}
                    disabled={checkingOut || item.quantity >= item.product.stockQuantity}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>

                <button 
                  onClick={() => handleRemove(item.id)} 
                  className="btn-remove-item"
                  title="Remove Item"
                  disabled={checkingOut}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <aside className="order-summary-sidebar">
          <h3>Order Summary</h3>
          
          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            {shipping > 0 && (
              <p className="shipping-notice">
                Add <strong>${(50 - subtotal).toFixed(2)}</strong> more to get <strong>FREE SHIPPING</strong>!
              </p>
            )}

            <hr className="summary-divider" />

            <div className="summary-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={handleCheckout} 
            disabled={checkingOut}
            className="btn-checkout-submit"
          >
            {checkingOut ? (
              <>
                <RefreshCw size={18} className="spinner-icon" /> Placing Order...
              </>
            ) : (
              <>
                Place Order <ArrowRight size={18} />
              </>
            )}
          </button>
          
          <div className="trust-checkout-notes">
            🔒 Secure 256-Bit SSL Encrypted Checkout
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
