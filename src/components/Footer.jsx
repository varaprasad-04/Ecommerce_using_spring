import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        {/* Brand Section */}
        <div className="footer-section brand-info">
          <Link to="/" className="footer-logo">
            <span className="logo-icon">🛒</span>
            <span className="logo-text">NexShop</span>
          </Link>
          <p className="brand-tagline">
            Your destination for premium quality products. We curate the best mobiles, laptops, accessories, shoes, and clothing.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h3>Categories</h3>
          <ul className="footer-links">
            <li><Link to="/products?category=Mobiles">Mobiles & Tablets</Link></li>
            <li><Link to="/products?category=Laptops">Laptops & PC</Link></li>
            <li><Link to="/products?category=Shoes">Footwear</Link></li>
            <li><Link to="/products?category=Clothing">Clothing & Apparel</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="footer-section contact-info">
          <h3>Get In Touch</h3>
          <ul className="contact-list">
            <li>
              <MapPin size={16} />
              <span>123 Commerce Way, Tech City, USA</span>
            </li>
            <li>
              <Phone size={16} />
              <span>+1 (555) 019-2834</span>
            </li>
            <li>
              <Mail size={16} />
              <span>support@nexshop.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} NexShop. All rights reserved.</p>
          <p className="payment-gateways">We Accept: Visa, Mastercard, AMEX, PayPal</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
