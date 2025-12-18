CREATE TABLE vip_levels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL,
    min_points INTEGER NOT NULL,
    max_points INTEGER,
    benefits_multiplier DECIMAL(3, 2) DEFAULT 1.0,
    badge_icon_url VARCHAR(255),
    badge_color VARCHAR(7),
    rank INTEGER UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO vip_levels (name, min_points, max_points, benefits_multiplier, badge_color, rank) 
VALUES 
    ('Bronze', 0, 999, 1.0, '#CD7F32', 1),
    ('Silver', 1000, 4999, 1.25, '#C0C0C0', 2),
    ('Gold', 5000, 19999, 1.5, '#FFD700', 3),
    ('Platinum', 20000, NULL, 2.0, '#E5E4E2', 4);
