import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { GraphQLClient, gql } from 'graphql-request';
import './App.css';

const API_BASE_URL = 'http://localhost:8001/api';
const GRAPHQL_URL = 'http://localhost:8001/graphql';

const graphQLClient = new GraphQLClient(GRAPHQL_URL);

const GET_PRODUCTS_QUERY = gql`
  {
    products {
      id
      name
      price
    }
  }
`;

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '' });
  const [activeTab, setActiveTab] = useState('rest'); // 'rest' or 'graphql'

  // Fetch products using REST API
  const fetchProductsREST = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/products`);
      setProducts(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // Fetch products using GraphQL
  const fetchProductsGraphQL = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await graphQLClient.request(GET_PRODUCTS_QUERY);
      setProducts(data.products);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'rest') {
      fetchProductsREST();
    } else {
      fetchProductsGraphQL();
    }
  }, [activeTab]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('Product name is required');
      return;
    }

    if (!formData.price || isNaN(formData.price) || parseFloat(formData.price) < 0) {
      setError('Price must be a valid positive number');
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/products`, {
        name: formData.name,
        price: parseFloat(formData.price),
      });

      setFormData({ name: '', price: '' });
      // Refresh products list
      if (activeTab === 'rest') {
        fetchProductsREST();
      } else {
        fetchProductsGraphQL();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Catalog</h1>
        <div className="tabs">
          <button
            className={activeTab === 'rest' ? 'active' : ''}
            onClick={() => setActiveTab('rest')}
          >
            REST API
          </button>
          <button
            className={activeTab === 'graphql' ? 'active' : ''}
            onClick={() => setActiveTab('graphql')}
          >
            GraphQL
          </button>
        </div>
      </header>

      <main className="App-main">
        <div className="product-form">
          <h2>Add New Product</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Product Name:</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter product name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="price">Price:</label>
              <input
                type="number"
                id="price"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="Enter price"
                required
              />
            </div>
            <button type="submit">Add Product</button>
          </form>
        </div>

        <div className="products-section">
          <div className="products-header">
            <h2>Products ({activeTab.toUpperCase()})</h2>
            <button onClick={activeTab === 'rest' ? fetchProductsREST : fetchProductsGraphQL}>
              Refresh
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="empty-state">No products found. Add your first product!</div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <h3>{product.name}</h3>
                  <p className="price">${parseFloat(product.price).toFixed(2)}</p>
                  <p className="product-id">ID: {product.id}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

