import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './client/ClientDashboard.css';
import './Competitions.css';

const Competitions = () => {
    const [competitions, setCompetitions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchCompetitions();
    }, [filter]);

    const fetchCompetitions = async () => {
        try {
            const params = filter !== 'all' ? `?status=${filter}` : '';
            const response = await api.get(`/competitions${params}`);
            setCompetitions(response.data.data);
        } catch (error) {
            console.error('Failed to fetch competitions:', error);
        } finally {
            setLoading(false);
        }
    };

    const joinCompetition = async (competitionId) => {
        try {
            await api.post(`/client/competitions/${competitionId}/join`);
            alert('Successfully joined competition!');
            fetchCompetitions();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to join competition');
        }
    };

    const getTypeIcon = (type) => {
        if (type === 'deposit_based') return '💰';
        if (type === 'commitment_based') return '🎯';
        return '🎲';
    };

    const getStatusBadge = (status) => {
        const badges = {
            upcoming: { class: 'badge-primary', text: 'Upcoming' },
            active: { class: 'badge-success', text: 'Active' },
            completed: { class: 'badge-error', text: 'Completed' }
        };
        const badge = badges[status] || badges.upcoming;
        return <span className={`badge ${badge.class}`}>{badge.text}</span>;
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading"></div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>🎊 Competitions</h1>
                <p>Join competitions and win amazing prizes!</p>
            </div>

            <div className="filter-tabs">
                <button
                    className={`tab ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    className={`tab ${filter === 'upcoming' ? 'active' : ''}`}
                    onClick={() => setFilter('upcoming')}
                >
                    Upcoming
                </button>
                <button
                    className={`tab ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    Active
                </button>
                <button
                    className={`tab ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completed
                </button>
            </div>

            <div className="competitions-grid">
                {competitions.map((comp, index) => (
                    <div key={comp.id} className="card card-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="competition-header">
                            <div className="competition-icon">{getTypeIcon(comp.type)}</div>
                            {getStatusBadge(comp.status)}
                        </div>
                        <h3>{comp.title}</h3>
                        <p className="competition-description">{comp.description}</p>

                        <div className="competition-details">
                            <div className="detail-item">
                                <span className="detail-label">Type:</span>
                                <span className="detail-value">{comp.type.replace('_', ' ')}</span>
                            </div>
                            {comp.min_deposit && (
                                <div className="detail-item">
                                    <span className="detail-label">Min Deposit:</span>
                                    <span className="detail-value">${comp.min_deposit}</span>
                                </div>
                            )}
                            {comp.max_participants && (
                                <div className="detail-item">
                                    <span className="detail-label">Max Participants:</span>
                                    <span className="detail-value">{comp.max_participants}</span>
                                </div>
                            )}
                            <div className="detail-item">
                                <span className="detail-label">Start:</span>
                                <span className="detail-value">{new Date(comp.start_date).toLocaleDateString()}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">End:</span>
                                <span className="detail-value">{new Date(comp.end_date).toLocaleDateString()}</span>
                            </div>
                        </div>

                        {comp.status === 'active' || comp.status === 'upcoming' ? (
                            <button
                                className="btn btn-primary btn-block"
                                onClick={() => joinCompetition(comp.id)}
                            >
                                Join Competition
                            </button>
                        ) : (
                            <button className="btn btn-secondary btn-block" disabled>
                                Ended
                            </button>
                        )}
                    </div>
                ))}

                {competitions.length === 0 && (
                    <div className="empty-state">
                        <p>No competitions found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Competitions;
