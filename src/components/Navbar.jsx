import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Search, Menu, X, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, cartCount, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar-container">
      <div className="container navbar-content">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <span className="logo-icon">🛒</span>
          <span className="logo-text">NexShop</span>
        </Link>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearchSubmit} className="search-bar-desktop">
          <input
            type="text"
            placeholder="Search products, brands and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">
            <Search size={18} />
          </button>
        </form>

        {/* Navigation Links - Desktop */}
        <div className="navbar-links-desktop">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Products
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Contact
          </NavLink>
        </div>

        {/* User Actions - Desktop */}
        <div className="navbar-actions-desktop">
          <Link to="/cart" className="cart-badge-container">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="user-profile-menu">
              <span className="welcome-name">
                <User size={16} />
                Hi, {user.name.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="logout-btn-nav" title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="auth-buttons-nav">
              <Link to="/login" className="nav-btn-secondary">Login</Link>
              <Link to="/register" className="nav-btn-primary">Register</Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button className="mobile-toggle-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-sidebar-overlay" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-header">
          <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
            <span className="logo-icon">🛒</span>
            <span className="logo-text">NexShop</span>
          </Link>
        </div>

        {/* Search Bar - Mobile */}
        <form onSubmit={handleSearchSubmit} className="search-bar-mobile">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">
            <Search size={18} />
          </button>
        </form>

        {/* Navigation Links - Mobile */}
        <div className="mobile-nav-links">
          <NavLink to="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/cart" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Cart ({cartCount})
          </NavLink>
          <NavLink to="/about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </NavLink>
        </div>

        {/* User Actions - Mobile */}
        <div className="mobile-sidebar-footer">
          {user ? (
            <div className="mobile-user-info">
              <div className="user-details">
                <User size={20} />
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="mobile-logout-btn">
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="mobile-auth-buttons">
              <Link to="/login" className="mobile-auth-btn-sec" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="mobile-auth-btn-pri" onClick={() => setMobileMenuOpen(false)}>
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
