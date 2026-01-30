import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import ProductForm from './pages/ProductForm';
import './App.css';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App">
                    <Navbar />
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        {/* Private Routes */}
                        <Route
                            path="/"
                            element={
                                <PrivateRoute>
                                    <ProductList />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/product/:id"
                            element={
                                <PrivateRoute>
                                    <ProductDetail />
                                </PrivateRoute>
                            }
                        />

                        {/* Admin Only Routes */}
                        <Route
                            path="/admin/add-product"
                            element={
                                <PrivateRoute adminOnly={true}>
                                    <ProductForm />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/admin/edit-product/:id"
                            element={
                                <PrivateRoute adminOnly={true}>
                                    <ProductForm />
                                </PrivateRoute>
                            }
                        />

                        {/* Catch all - redirect to home */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;