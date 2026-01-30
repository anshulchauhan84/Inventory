import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { inventoryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './ProductList.css';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const { isAdmin } = useAuth();

    const categories = [
        { name: 'All', icon: '🏪' },
        { name: 'Stationery', icon: '📝' },
        { name: 'Electronics', icon: '💻' },
        { name: 'Clothing', icon: '👕' },
        { name: 'Food', icon: '🍔' },
        { name: 'Furniture', icon: '🪑' },
        { name: 'Other', icon: '📦' }
    ];

    // Default images for categories
    const getCategoryImage = (category) => {
        const images = {
            'Stationery': 'https://images.unsplash.com/photo-1485988412941-77a35537dae4?w=400&h=300&fit=crop',
            'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
            'Clothing': 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=300&fit=crop',
            'Food': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
            'Furniture': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
            'Other': 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=300&fit=crop'
        };
        return images[category] || 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=300&fit=crop';
    };

    useEffect(() => {
        fetchProducts();
    }, [categoryFilter]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const params = {};
            if (categoryFilter && categoryFilter !== 'All') {
                params.category = categoryFilter;
            }
            if (searchTerm) {
                params.search = searchTerm;
            }

            const response = await inventoryAPI.getAll(params);
            setProducts(response.data.data);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await inventoryAPI.delete(id);
                setProducts(products.filter((p) => p._id !== id));
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete product');
            }
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading products...</p>
            </div>
        );
    }

    return (
        <div className="product-list-container">
            <div className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="gradient-text">Discover Amazing Products</span>
                    </h1>
                    <p className="hero-subtitle">Explore our curated collection of quality items</p>
                </div>
                {isAdmin() && (
                    <Link to="/admin/add-product" className="add-btn">
                        <span className="add-icon">+</span>
                        Add New Product
                    </Link>
                )}
            </div>

            <div className="search-filter-section">
                <form onSubmit={handleSearch} className="modern-search-form">
                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search for products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="modern-search-input"
                        />
                        <button type="submit" className="search-submit-btn">
                            Search
                        </button>
                    </div>
                </form>

                <div className="category-filter-modern">
                    <p className="filter-label">Filter by Category</p>
                    <div className="category-pills">
                        {categories.map((cat) => (
                            <button
                                key={cat.name}
                                className={`category-pill ${categoryFilter === cat.name || (cat.name === 'All' && !categoryFilter) ? 'active' : ''}`}
                                onClick={() => setCategoryFilter(cat.name === 'All' ? '' : cat.name)}
                            >
                                <span className="pill-icon">{cat.icon}</span>
                                <span className="pill-text">{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            {products.length === 0 ? (
                <div className="no-products">
                    <div className="empty-state">
                        <span className="empty-icon">📦</span>
                        <h3>No products found</h3>
                        <p>Try adjusting your search or filters</p>
                        {isAdmin() && (
                            <Link to="/admin/add-product" className="add-btn">
                                Add First Product
                            </Link>
                        )}
                    </div>
                </div>
            ) : (
                <div className="products-grid-modern">
                    {products.map((product) => (
                        <div key={product._id} className="product-card-modern">
                            <div className="product-image-wrapper">
                                <img
                                    src={product.imageUrl || getCategoryImage(product.category)}
                                    alt={product.productName}
                                    className="product-image"
                                    onError={(e) => {
                                        e.target.src = getCategoryImage(product.category);
                                    }}
                                />
                                <div className="product-badge-container">
                                    <span className="category-badge-modern">{product.category}</span>
                                    {product.stock === 0 && (
                                        <span className="stock-badge out">Out of Stock</span>
                                    )}
                                    {product.stock > 0 && product.stock < 10 && (
                                        <span className="stock-badge low">Low Stock</span>
                                    )}
                                </div>
                            </div>

                            <div className="product-content">
                                <h3 className="product-title-modern">{product.productName}</h3>

                                {product.description && (
                                    <p className="product-description-preview">
                                        {product.description.substring(0, 80)}
                                        {product.description.length > 80 ? '...' : ''}
                                    </p>
                                )}

                                <div className="product-meta">
                                    <div className="price-section">
                                        <span className="price-label">Price</span>
                                        <span className="price-value">₹{product.price}</span>
                                    </div>
                                    <div className="stock-section">
                                        <span className="stock-label">Stock</span>
                                        <span className={`stock-count ${product.stock === 0 ? 'out-of-stock' : product.stock < 10 ? 'low-stock' : ''}`}>
                                            {product.stock}
                                        </span>
                                    </div>
                                </div>

                                <div className="product-actions-modern">
                                    <Link to={`/product/${product._id}`} className="btn-view">
                                        View Details
                                    </Link>
                                    {isAdmin() && (
                                        <>
                                            <Link to={`/admin/edit-product/${product._id}`} className="btn-edit">
                                                ✏️
                                            </Link>
                                            <button onClick={() => handleDelete(product._id)} className="btn-delete">
                                                🗑️
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;