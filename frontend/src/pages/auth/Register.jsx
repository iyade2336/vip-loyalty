import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        role: 'client',
        promo_code: '',
        player_id: '',
        platform: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters');
            return;
        }

        if (formData.role === 'client' && !formData.promo_code) {
            setError('Promo code is required for client registration');
            return;
        }

        setLoading(true);

        try {
            const data = {
                email: formData.email,
                password: formData.password,
                role: formData.role,
                ...(formData.role === 'client' && {
                    promo_code: formData.promo_code,
                    player_id: formData.player_id,
                    platform: formData.platform
                })
            };

            await register(data);
            navigate(formData.role === 'client' ? '/client/dashboard' : '/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card fade-in">
                <div className="auth-header">
                    <h1 className="gradient-text">Create Account</h1>
                    <p>Join the VIP Loyalty Platform</p>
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
                            name="email"
                            className="input"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className="input"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                className="input"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="promo_code">Promo Code (Required for Clients)</label>
                        <input
                            type="text"
                            id="promo_code"
                            name="promo_code"
                            className="input"
                            placeholder="Enter agent promo code"
                            value={formData.promo_code}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="player_id">Player ID (Optional)</label>
                            <input
                                type="text"
                                id="player_id"
                                name="player_id"
                                className="input"
                                placeholder="Your player ID"
                                value={formData.player_id}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="platform">Platform (Optional)</label>
                            <input
                                type="text"
                                id="platform"
                                name="platform"
                                className="input"
                                placeholder="e.g., Steam, Epic"
                                value={formData.platform}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block btn-ripple"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="loading" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                Creating account...
                            </>
                        ) : (
                            'Create Account'
                        )}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?{' '}
                        <Link to="/login" className="link-primary">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
