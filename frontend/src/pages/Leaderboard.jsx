import React, { useEffect, useState } from 'react';
import api from '../services/api';
import VipBadge from '../components/vip/VipBadge';
import './client/ClientDashboard.css';
import './Leaderboard.css';

const Leaderboard = () => {
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    const fetchLeaderboard = async () => {
        try {
            const response = await api.get('/leaderboard');
            setLeaderboard(response.data.data);
        } catch (error) {
            console.error('Failed to fetch leaderboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const getMedalEmoji = (position) => {
        if (position === 1) return '🥇';
        if (position === 2) return '🥈';
        if (position === 3) return '🥉';
        return position;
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
                <h1>🏆 Leaderboard</h1>
                <p>Top VIP players by total deposits</p>
            </div>

            <div className="leaderboard-container">
                {/* Top 3 Podium */}
                {leaderboard.length >= 3 && (
                    <div className="podium">
                        {/* 2nd Place */}
                        <div className="podium-item podium-2 stagger-item">
                            <VipBadge level={leaderboard[1]?.vip_level_name || 'Bronze'} size="md" />
                            <div className="podium-rank">🥈</div>
                            <div className="podium-info">
                                <h3>{leaderboard[1]?.email}</h3>
                                <p>${leaderboard[1]?.total_deposits.toFixed(2)}</p>
                            </div>
                        </div>

                        {/* 1st Place */}
                        <div className="podium-item podium-1 stagger-item">
                            <VipBadge level={leaderboard[0]?.vip_level_name || 'Bronze'} size="lg" />
                            <div className="podium-rank rank-1">🥇</div>
                            <div className="podium-info">
                                <h3>{leaderboard[0]?.email}</h3>
                                <p>${leaderboard[0]?.total_deposits.toFixed(2)}</p>
                            </div>
                        </div>

                        {/* 3rd Place */}
                        <div className="podium-item podium-3 stagger-item">
                            <VipBadge level={leaderboard[2]?.vip_level_name || 'Bronze'} size="md" />
                            <div className="podium-rank">🥉</div>
                            <div className="podium-info">
                                <h3>{leaderboard[2]?.email}</h3>
                                <p>${leaderboard[2]?.total_deposits.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Rest of Leaderboard */}
                <div className="leaderboard-table card">
                    <table>
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Player</th>
                                <th>VIP Level</th>
                                <th>VIP Points</th>
                                <th>Total Deposits</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leaderboard.slice(3).map((player, index) => (
                                <tr key={player.id} className="stagger-item">
                                    <td className="rank-cell">{index + 4}</td>
                                    <td className="player-cell">{player.email}</td>
                                    <td>
                                        <div className="vip-badge-cell">
                                            <VipBadge level={player.vip_level_name} size="sm" showLabel={false} />
                                            <span>{player.vip_level_name}</span>
                                        </div>
                                    </td>
                                    <td>{player.vip_points}</td>
                                    <td className="deposit-cell">${player.total_deposits.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
