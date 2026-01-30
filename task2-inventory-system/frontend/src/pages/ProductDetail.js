import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { inventoryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAdmin } = useAuth();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await inventoryAPI.getById(id);
            setProduct(response.data.data);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch product');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await inventoryAPI.delete(id);
                navigate('/');
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete product');
            }
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading product details...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="error-container">
                <h2>Error</h2>
                <p>{error || 'Product not found'}</p>
                <Link to="/" className="back-btn">Back to Products</Link>
            </div>
        );
    }

    return (
        <div className="product-detail-container">
            <div className="breadcrumb">
                <Link to="/">Products</Link> / {product.productName}
            </div>

            <div className="product-detail-card">
                <div className="product-detail-header">
                    <div>
                        <h1>{product.productName}</h1>
                        <span className="category-badge">{product.category}</span>
                    </div>
                    {isAdmin() && (
                        <div className="admin-actions">
                            <Link to={`/admin/edit-product/${product._id}`} className="edit-btn">
                                Edit Product
                            </Link>
                            <button onClick={handleDelete} className="delete-btn">
                                Delete Product
                            </button>
                        </div>
                    )}
                </div>

                <div className="product-detail-content">
                    <div className="detail-section">
                        <h3>Product Information</h3>
                        <div className="detail-grid">
                            <div className="detail-item">
                                <span className="detail-label">Price</span>
                                <span className="detail-value price">₹{product.price}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Stock</span>
                                <span className={`detail-value stock ${product.stock === 0 ? 'out-of-stock' : product.stock < 10 ? 'low-stock' : ''}`}>
                                    {product.stock} units
                                    {product.stock === 0 && ' (Out of Stock)'}
                                    {product.stock > 0 && product.stock < 10 && ' (Low Stock)'}
                                </span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Category</span>
                                <span className="detail-value">{product.category}</span>
                            </div>
                        </div>
                    </div>

                    {product.description && (
                        <div className="detail-section">
                            <h3>Description</h3>
                            <p className="description">{product.description}</p>
                        </div>
                    )}

                    <div className="detail-section">
                        <h3>Metadata</h3>
                        <div className="metadata">
                            <div className="metadata-item">
                                <span className="detail-label">Created At</span>
                                <span className="detail-value">
                                    {new Date(product.createdAt).toLocaleString()}
                                </span>
                            </div>
                            <div className="metadata-item">
                                <span className="detail-label">Last Updated</span>
                                <span className="detail-value">
                                    {new Date(product.updatedAt).toLocaleString()}
                                </span>
                            </div>
                            {product.createdBy && (
                                <div className="metadata-item">
                                    <span className="detail-label">Created By</span>
                                    <span className="detail-value">{product.createdBy.username}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="action-buttons">
                    <Link to="/" className="back-btn">
                        ← Back to Products
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;