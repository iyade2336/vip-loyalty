import React from 'react';
import './VipBadge.css';

const VipBadge = ({ level, size = 'md', animated = true, showLabel = true }) => {
    const levelConfig = {
        Bronze: {
            color: '#CD7F32',
            glow: 'rgba(205, 127, 50, 0.4)',
            gradient: 'linear-gradient(135deg, #CD7F32 0%, #b87333 100%)'
        },
        Silver: {
            color: '#C0C0C0',
            glow: 'rgba(192, 192, 192, 0.4)',
            gradient: 'linear-gradient(135deg, #C0C0C0 0%, #a8a8a8 100%)'
        },
        Gold: {
            color: '#FFD700',
            glow: 'rgba(255, 215, 0, 0.4)',
            gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
        },
        Platinum: {
            color: '#E5E4E2',
            glow: 'rgba(229, 228, 226, 0.4)',
            gradient: 'linear-gradient(135deg, #E5E4E2 0%, #b8b5b2 100%)'
        }
    };

    const config = levelConfig[level] || levelConfig.Bronze;

    const sizeClasses = {
        sm: 'vip-badge-sm',
        md: 'vip-badge-md',
        lg: 'vip-badge-lg',
        xl: 'vip-badge-xl'
    };

    return (
        <div className={`vip-badge ${sizeClasses[size]} ${animated ? 'vip-badge-animated' : ''}`}>
            <div
                className="vip-badge-inner"
                style={{
                    background: config.gradient,
                    '--glow-color': config.glow
                }}
            >
                <svg className="vip-badge-icon" viewBox="0 0 24 24" fill="none">
                    <path
                        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                {showLabel && <span className="vip-badge-label">{level}</span>}
            </div>
            {animated && (
                <>
                    <div className="vip-badge-glow" style={{ background: config.glow }}></div>
                    <div className="vip-badge-particles">
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className="particle"
                                style={{
                                    '--angle': `${i * 45}deg`,
                                    background: config.color
                                }}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default VipBadge;
