import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import productApi from '../api/productApi';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal, RefreshCw } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Categories and Brands lists generated dynamically
  const [categories, setCategories] = useState(['All']);
  const [brands, setBrands] = useState(['All']);

  const categoryQuery = searchParams.get('category');

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await productApi.getAllProducts();
      setProducts(data);
      setFilteredProducts(data);

      // Extract unique categories & brands
      const uniqueCats = ['All', ...new Set(data.map(p => p.category).filter(Boolean))];
      const uniqueBrands = ['All', ...new Set(data.map(p => p.brand).filter(Boolean))];
      setCategories(uniqueCats);
      setBrands(uniqueBrands);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch products. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Update selected category if query parameter changes (from homepage navigation)
  useEffect(() => {
    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
    } else {
      setSelectedCategory('All');
    }
  }, [categoryQuery]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(
        p => p.category && p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Brand
    if (selectedBrand !== 'All') {
      result = result.filter(
        p => p.brand && p.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    // Sort products
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(result);
  }, [selectedCategory, selectedBrand, sortBy, products]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="container products-page-container fade-in">
      {/* Page Title */}
      <div className="products-page-header">
        <div>
          <h2>Our Products</h2>
          <p>Showing {filteredProducts.length} premium products</p>
        </div>
        
        {/* Sort Dropdown */}
        <div className="sort-wrapper">
          <label htmlFor="sort">Sort By:</label>
          <select 
            id="sort" 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Alphabetical: A-Z</option>
          </select>
        </div>
      </div>

      <div className="products-layout">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <div className="sidebar-header">
            <h3>
              <Filter size={18} />
              Filters
            </h3>
            <button onClick={clearFilters} className="clear-filters-btn">
              Reset
            </button>
          </div>

          {/* Category Filter */}
          <div className="filter-group-wrapper">
            <h4>Categories</h4>
            <div className="filter-options-list">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(cat);
                    // Update searchParams
                    if (cat === 'All') {
                      searchParams.delete('category');
                      setSearchParams(searchParams);
                    } else {
                      setSearchParams({ category: cat });
                    }
                  }}
                  className={`filter-option-btn ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="filter-group-wrapper">
            <h4>Brands</h4>
            <div className="filter-options-list">
              {brands.map((brand, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedBrand(brand)}
                  className={`filter-option-btn ${selectedBrand === brand ? 'active' : ''}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid Section */}
        <main className="products-grid-section">
          {loading ? (
            <div className="spinner-container">
              <div className="spinner"></div>
            </div>
          ) : error ? (
            <div className="error-container">
              <p className="error-msg">{error}</p>
              <button onClick={fetchProducts} className="retry-btn">
                <RefreshCw size={16} /> Retry
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-products-container">
              <h3>No products found</h3>
              <p>Try resetting the filters or check another category.</p>
              <button onClick={clearFilters} className="clear-btn-main">Reset Filters</button>
            </div>
          ) : (
            <div className="products-cards-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
