import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await login(email, password);
            const userRole = response.data.user.role;

            // Redirect based on role
            if (userRole === 'admin') {
                navigate('/admin/dashboard');
            } else if (userRole === 'agent') {
                navigate('/agent/dashboard');
            } else if ('client') {
                navigate('/client/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card fade-in">
                <div className="auth-header">
                    <h1 className="gradient-text">Welcome Back</h1>
                    <p>Sign in to your VIP Loyalty account</p>
                </div>

                {error && (
                    <div className="alert alert-error">
                        <span>⚠️</span>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            className="input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            className="input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block btn-ripple"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="loading" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                Signing in...
                            </>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Don't have an account?{' '}
                        <Link to="/register" className="link-primary">
                            Register here
                        </Link>
                    </p>
                </div>

                <div className="demo-credentials">
                    <p className="demo-title">Demo Credentials:</p>
                    <div className="demo-grid">
                        <div>
                            <strong>Admin:</strong><br />
                            admin@viployalty.com<br />
                            Admin@123456
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
