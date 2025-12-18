CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    player_id VARCHAR(100),
    platform VARCHAR(100),
    vip_level_id UUID REFERENCES vip_levels(id),
    total_deposits DECIMAL(12, 2) DEFAULT 0,
    vip_points INTEGER DEFAULT 0,
    registered_promo_code VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_clients_user_id ON clients(user_id);
CREATE INDEX idx_clients_vip_level ON clients(vip_level_id);
CREATE INDEX idx_clients_total_deposits ON clients(total_deposits DESC);
