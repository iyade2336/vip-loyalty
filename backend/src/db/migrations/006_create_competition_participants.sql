CREATE TABLE competition_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    competition_id UUID NOT NULL REFERENCES competitions(id) ON DELETE CASCADE,
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    total_deposits DECIMAL(12, 2) DEFAULT 0,
    is_winner BOOLEAN DEFAULT FALSE,
    prize_won VARCHAR(255),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(competition_id, client_id)
);

CREATE INDEX idx_comp_participants_competition ON competition_participants(competition_id);
CREATE INDEX idx_comp_participants_client ON competition_participants(client_id);
