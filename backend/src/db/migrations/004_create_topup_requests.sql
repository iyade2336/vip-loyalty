CREATE TYPE topup_status AS ENUM ('pending', 'approved', 'rejected');

CREATE TABLE topup_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agent_id UUID NOT NULL REFERENCES users(id),
    client_id UUID NOT NULL REFERENCES clients(id),
    player_id VARCHAR(100) NOT NULL,
    platform VARCHAR(100) NOT NULL,
    promo_code VARCHAR(50) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    status topup_status DEFAULT 'pending',
    approved_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_topup_agent ON topup_requests(agent_id);
CREATE INDEX idx_topup_client ON topup_requests(client_id);
CREATE INDEX idx_topup_status ON topup_requests(status);
