CREATE TYPE competition_type AS ENUM ('deposit_based', 'commitment_based', 'random_draw');
CREATE TYPE competition_status AS ENUM ('upcoming', 'active', 'completed');

CREATE TABLE competitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type competition_type NOT NULL,
    min_deposit DECIMAL(10, 2),
    max_participants INTEGER,
    prizes JSONB,
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    status competition_status DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_competitions_status ON competitions(status);
CREATE INDEX idx_competitions_dates ON competitions(start_date, end_date);
