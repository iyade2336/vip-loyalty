import pool from '../config/database.js';

export const CompetitionParticipant = {
    async join(competitionId, clientId) {
        const result = await pool.query(
            `INSERT INTO competition_participants (competition_id, client_id, total_deposits)
       VALUES ($1, $2, 0)
       ON CONFLICT (competition_id, client_id) DO NOTHING
       RETURNING *`,
            [competitionId, clientId]
        );
        return result.rows[0];
    },

    async updateDeposits(competitionId, clientId, amount) {
        const result = await pool.query(
            `UPDATE competition_participants 
       SET total_deposits = total_deposits + $1
       WHERE competition_id = $2 AND client_id = $3
       RETURNING *`,
            [amount, competitionId, clientId]
        );
        return result.rows[0];
    },

    async setWinner(competitionId, clientId, prizewon) {
        const result = await pool.query(
            `UPDATE competition_participants 
       SET is_winner = true, prize_won = $1
       WHERE competition_id = $2 AND client_id = $3
       RETURNING *`,
            [prizewon, competitionId, clientId]
        );
        return result.rows[0];
    },

    async getByClient(clientId) {
        const result = await pool.query(
            `SELECT cp.*, c.title, c.description, c.type, c.status, c.start_date, c.end_date
       FROM competition_participants cp
       JOIN competitions c ON cp.competition_id = c.id
       WHERE cp.client_id = $1
       ORDER BY c.start_date DESC`,
            [clientId]
        );
        return result.rows;
    },

    async getTopParticipants(competitionId, limit = 10) {
        const result = await pool.query(
            `SELECT cp.*, c.player_id, u.email
       FROM competition_participants cp
       JOIN clients c ON cp.client_id = c.id
       JOIN users u ON c.user_id = u.id
       WHERE cp.competition_id = $1
       ORDER BY cp.total_deposits DESC
       LIMIT $2`,
            [competitionId, limit]
        );
        return result.rows;
    }
};
