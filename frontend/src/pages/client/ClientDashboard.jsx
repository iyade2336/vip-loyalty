import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import VipBadge from '../../components/vip/VipBadge';
import './ClientDashboard.css';

const ClientDashboard = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await api.get('/client/dashboard');
            setDashboardData(response.data.data);
        } catch (error) {
            console.error('Failed to fetch dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading"></div>
            </div>
        );
    }

    const { client, rank, active_competitions_count } = dashboardData || {};

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome Back!</h1>
                <p>Track your VIP progress and rewards</p>
            </div>

            <div className="dashboard-grid">
                {/* VIP Status Card */}
                <div className="card card-hover stagger-item">
                    <div className="card-header">
                        <h2>VIP Status</h2>
                    </div>
                    <div className="vip-status-content">
                        <VipBadge level={client?.vip_level_name || 'Bronze'} size="xl" />
                        <div className="vip-info">
                            <h3>{client?.vip_level_name || 'Bronze'} Tier</h3>
                            <p>{client?.vip_points || 0} VIP Points</p>
                            {client?.max_points && (
                                <div className="vip-progress">
                                    <div className="progress-bar-container">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${((client?.vip_points || 0) / client?.max_points) * 100}%`,
                                                background: 'linear-gradient(90deg, var(--primary), var(--primary-light))'
                                            }}
                                        ></div>
                                    </div>
                                    <p className="progress-text">
                                        {client?.max_points - (client?.vip_points || 0)} points to next level
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="card card-hover stagger-item">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))' }}>
                            💰
                        </div>
                        <div className="stat-content">
                            <h3>${client?.total_deposits?.toFixed(2) || '0.00'}</h3>
                            <p>Total Deposits</p>
                        </div>
                    </div>
                </div>

                <div className="card card-hover stagger-item">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, var(--warning), #d97706)' }}>
                            🏆
                        </div>
                        <div className="stat-content">
                            <h3>#{rank || 'N/A'}</h3>
                            <p>Leaderboard Rank</p>
                        </div>
                    </div>
                </div>

                <div className="card card-hover stagger-item">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, var(--secondary), var(--secondary-dark))' }}>
                            🎯
                        </div>
                        <div className="stat-content">
                            <h3>{active_competitions_count || 0}</h3>
                            <p>Active Competitions</p>
                        </div>
                    </div>
                </div>

                {/* Player Info */}
                <div className="card card-hover stagger-item" style={{ gridColumn: 'span 2' }}>
                    <div className="card-header">
                        <h2>Player Information</h2>
                    </div>
                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label">Player ID:</span>
                            <span className="info-value">{client?.player_id || 'Not set'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Platform:</span>
                            <span className="info-value">{client?.platform || 'Not set'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Promo Code Used:</span>
                            <span className="info-value">{client?.registered_promo_code}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
