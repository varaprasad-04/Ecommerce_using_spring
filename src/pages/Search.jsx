import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import productApi from '../api/productApi';
import ProductCard from '../components/ProductCard';
import { Search as SearchIcon, ArrowLeft, RefreshCw } from 'lucide-react';

const Search = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const query = searchParams.get('q') || '';

  const performSearch = async () => {
    if (!query.trim()) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const results = await productApi.searchProducts(query.trim());
      setProducts(results);
    } catch (err) {
      console.error(err);
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    performSearch();
  }, [query]);

  return (
    <div className="container search-page-container fade-in">
      <div className="search-page-header">
        <div className="search-header-title-row">
          <SearchIcon size={24} className="search-page-icon" />
          <h2>Search Results</h2>
        </div>
        <p>
          {loading 
            ? `Searching for "${query}"...` 
            : `Showing ${products.length} results for "${query}"`
          }
        </p>
      </div>

      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-msg">{error}</p>
          <button onClick={performSearch} className="retry-btn">
            <RefreshCw size={16} /> Retry Search
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-search-container">
          <h3>No matches found</h3>
          <p>We couldn't find any products matching "{query}". Try checking your spelling or search for something else like "macbook" or "phone".</p>
          <div className="empty-search-actions">
            <Link to="/products" className="btn-primary">
              <ArrowLeft size={16} /> Browse All Products
            </Link>
          </div>
        </div>
      ) : (
        <div className="products-cards-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
