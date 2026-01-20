import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // --- UPDATED SUBMIT FUNCTION ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors
        try {
            // Attempt to register
            await axios.post('http://localhost:8080/api/auth/register', formData);
            
            // If successful:
            alert('Registration Successful! Please Login.');
            navigate('/login');
        } catch (err) {
            // FIX: Capture the REAL error from the backend
            console.error("Registration Error Details:", err);
            
            // Check if there is a response from the server (e.g., "Email already exists")
            if (err.response && err.response.data) {
                // If the data is a simple string, show it. If it's an object, simplify it.
                const serverMessage = typeof err.response.data === 'string' 
                    ? err.response.data 
                    : JSON.stringify(err.response.data);
                setError(serverMessage);
            } else if (err.message) {
                // If no response (e.g., Network Error / CORS), show the browser error
                setError(err.message + " - Check if Backend is running and CORS is enabled.");
            } else {
                setError("An unexpected error occurred.");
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
                            <i className="bi bi-person-plus-fill text-white fs-1"></i>
                        </div>
                        <h2 className="fw-bold mt-3" style={{ color: '#2c3e50' }}>Join the Movement</h2>
                        <p className="text-muted">Create an account to start your journey</p>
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
                        
                        {/* Name Input */}
                        <div className="mb-4">
                            <label className="form-label text-muted fw-bold small">FULL NAME</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                    <i className="bi bi-person text-secondary"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control bg-light border-start-0"
                                    name="name"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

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

                        {/* Register Button */}
                        <div className="d-grid gap-2">
                            <button type="submit" className="btn btn-success btn-lg shadow-sm" style={styles.button}>
                                Create Account
                            </button>
                        </div>
                    </form>

                    {/* Footer Links */}
                    <div className="text-center mt-4">
                        <p className="small text-muted">
                            Already have an account? 
                            <span 
                                onClick={() => navigate('/login')} 
                                style={styles.link}
                                className="ms-1 fw-bold text-success"
                            >
                                Login here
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

export default RegisterPage;