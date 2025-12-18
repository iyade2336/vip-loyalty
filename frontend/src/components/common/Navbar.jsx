import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    const getDashboardLink = () => {
        if (user.role === 'admin') return '/admin/dashboard';
        if (user.role === 'agent') return '/agent/dashboard';
        return '/client/dashboard';
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to={getDashboardLink()} className="navbar-brand">
                    <span className="gradient-text">VIP Loyalty</span>
                </Link>

                <div className="navbar-menu">
                    {user.role === 'admin' && (
                        <>
                            <Link to="/admin/dashboard" className={`nav-link ${isActive('/admin/dashboard') ? 'active' : ''}`}>
                                Dashboard
                            </Link>
                            <Link to="/admin/agents" className={`nav-link ${isActive('/admin/agents') ? 'active' : ''}`}>
                                Agents
                            </Link>
                            <Link to="/admin/clients" className={`nav-link ${isActive('/admin/clients') ? 'active' : ''}`}>
                                Clients
                            </Link>
                            <Link to="/admin/topups" className={`nav-link ${isActive('/admin/topups') ? 'active' : ''}`}>
                                TopUps
                            </Link>
                            <Link to="/admin/competitions" className={`nav-link ${isActive('/admin/competitions') ? 'active' : ''}`}>
                                Competitions
                            </Link>
                        </>
                    )}

                    {user.role === 'agent' && (
                        <>
                            <Link to="/agent/dashboard" className={`nav-link ${isActive('/agent/dashboard') ? 'active' : ''}`}>
                                Dashboard
                            </Link>
                            <Link to="/agent/topups" className={`nav-link ${isActive('/agent/topups') ? 'active' : ''}`}>
                                TopUps
                            </Link>
                        </>
                    )}

                    {user.role === 'client' && (
                        <>
                            <Link to="/client/dashboard" className={`nav-link ${isActive('/client/dashboard') ? 'active' : ''}`}>
                                Dashboard
                            </Link>
                            <Link to="/leaderboard" className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}>
                                Leaderboard
                            </Link>
                            <Link to="/competitions" className={`nav-link ${isActive('/competitions') ? 'active' : ''}`}>
                                Competitions
                            </Link>
                        </>
                    )}
                </div>

                <div className="navbar-actions">
                    <div className="user-info">
                        <span className="user-email">{user.email}</span>
                        <span className="user-role badge badge-primary">{user.role}</span>
                    </div>
                    <button onClick={handleLogout} className="btn btn-secondary">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
