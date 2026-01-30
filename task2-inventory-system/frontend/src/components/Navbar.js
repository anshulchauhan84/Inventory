import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    📦 Inventory System
                </Link>

                <div className="navbar-menu">
                    {user ? (
                        <>
                            <Link to="/" className="navbar-link">
                                Products
                            </Link>
                            {isAdmin() && (
                                <Link to="/admin/add-product" className="navbar-link">
                                    Add Product
                                </Link>
                            )}
                            <div className="navbar-user">
                                <span className="user-info">
                                    {user.username} ({user.role})
                                </span>
                                <button onClick={handleLogout} className="logout-btn">
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="navbar-link">
                                Login
                            </Link>
                            <Link to="/register" className="navbar-link">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;