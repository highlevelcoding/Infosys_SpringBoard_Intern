import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // --- IMPROVED ERROR HANDLING HERE ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', formData);
            
            // 1. Save Token
            localStorage.setItem('token', response.data.token);
            
            // 2. Redirect
            navigate('/survey');
        } catch (err) {
            console.error("Login Error:", err);

            // Smart Error Handling
            if (err.response) {
                // The server responded with a status code (401, 403, 500)
                if (err.response.status === 401 || err.response.status === 403) {
                    setError('Incorrect email or password.');
                } else {
                    setError(`Server Error: ${err.response.data || 'Something went wrong.'}`);
                }
            } else if (err.message) {
                // Network Error (Backend down or CORS issue)
                setError('Cannot connect to server. Is the Backend running?');
            } else {
                setError('An unexpected error occurred.');
            }
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.overlay}></div>

            <div className="card shadow-lg border-0" style={styles.card}>
                <div className="card-body p-5">
                    
                    {/* Header Section */}
                    <div className="text-center mb-4">
                        <div style={styles.iconContainer}>
                            <i className="bi bi-person-circle text-white fs-1"></i>
                        </div>
                        <h2 className="fw-bold mt-3" style={{ color: '#2c3e50' }}>Welcome Back</h2>
                        <p className="text-muted">Login to track your footprint</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="alert alert-danger d-flex align-items-center" role="alert">
                            <i className="bi bi-exclamation-triangle-fill me-2"></i>
                            <div>{error}</div>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit}>
                        
                        {/* Email Input */}
                        <div className="mb-4">
                            <label className="form-label text-muted fw-bold small">EMAIL ADDRESS</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                    <i className="bi bi-envelope text-secondary"></i>
                                </span>
                                <input
                                    type="email"
                                    className="form-control bg-light border-start-0"
                                    name="email"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="mb-4">
                            <label className="form-label text-muted fw-bold small">PASSWORD</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                    <i className="bi bi-lock text-secondary"></i>
                                </span>
                                <input
                                    type="password"
                                    className="form-control bg-light border-start-0"
                                    name="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Login Button */}
                        <div className="d-grid gap-2">
                            <button type="submit" className="btn btn-success btn-lg shadow-sm" style={styles.button}>
                                Sign In <i className="bi bi-arrow-right-short"></i>
                            </button>
                        </div>
                    </form>

                    {/* Footer Links */}
                    <div className="text-center mt-4">
                        <p className="small text-muted">
                            Don't have an account? 
                            <span 
                                onClick={() => navigate('/register')} 
                                style={styles.link}
                                className="ms-1 fw-bold text-success"
                            >
                                Register here
                            </span>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

// --- CSS STYLES ---
const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', 
        position: 'relative',
        fontFamily: "'Poppins', sans-serif",
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
    },
    card: {
        width: '100%',
        maxWidth: '450px',
        borderRadius: '20px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        zIndex: 10,
    },
    iconContainer: {
        width: '80px',
        height: '80px',
        background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
        boxShadow: '0 4px 15px rgba(26, 188, 156, 0.4)'
    },
    input: {
        borderLeft: 'none',
        height: '50px',
        boxShadow: 'none'
    },
    button: {
        background: 'linear-gradient(to right, #11998e, #38ef7d)',
        border: 'none',
        height: '50px',
        fontSize: '1.1rem',
        transition: '0.3s'
    },
    link: {
        cursor: 'pointer',
        textDecoration: 'none'
    }
};

export default LoginPage;