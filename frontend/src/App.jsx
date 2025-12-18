import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ClientDashboard from './pages/client/ClientDashboard';
import Leaderboard from './pages/Leaderboard';
import Competitions from './pages/Competitions';
import './styles/index.css';
import './styles/animations.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" />;
    }

    return (
        <>
            <Navbar />
            {children}
        </>
    );
};

// Public Route Component
const PublicRoute = ({ children }) => {
    const { user } = useAuth();

    if (user) {
        if (user.role === 'admin') return <Navigate to="/admin/dashboard" />;
        if (user.role === 'agent') return <Navigate to="/agent/dashboard" />;
        return <Navigate to="/client/dashboard" />;
    }

    return children;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route
                        path="/login"
                        element={
                            <PublicRoute>
                                <Login />
                            </PublicRoute>
                        }
                    />
                    <Route
                        path="/register"
                        element={
                            <PublicRoute>
                                <Register />
                            </PublicRoute>
                        }
                    />

                    {/* Client Routes */}
                    <Route
                        path="/client/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['client']}>
                                <ClientDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/leaderboard"
                        element={
                            <ProtectedRoute>
                                <Leaderboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/competitions"
                        element={
                            <ProtectedRoute>
                                <Competitions />
                            </ProtectedRoute>
                        }
                    />

                    {/* Agent & Admin Routes - Placeholder */}
                    <Route
                        path="/agent/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['agent']}>
                                <div className="dashboard">
                                    <h1>Agent Dashboard</h1>
                                    <p>Agent dashboard coming soon...</p>
                                </div>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['admin']}>
                                <div className="dashboard">
                                    <h1>Admin Dashboard</h1>
                                    <p>Admin dashboard coming soon...</p>
                                </div>
                            </ProtectedRoute>
                        }
                    />

                    {/* Default Route */}
                    <Route path="/" element={<Navigate to="/login" />} />
                    <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
