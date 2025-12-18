import pool from '../config/database.js';

export const Competition = {
    async create({ title, description, type, min_deposit, max_participants, prizes, start_date, end_date }) {
        const result = await pool.query(
            `INSERT INTO competitions (title, description, type, min_deposit, max_participants, prizes, start_date, end_date, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'upcoming')
       RETURNING *`,
            [title, description, type, min_deposit, max_participants, prizes, start_date, end_date]
        );
        return result.rows[0];
    },

    async findById(id) {
        const result = await pool.query(
            'SELECT * FROM competitions WHERE id = $1',
            [id]
        );
        return result.rows[0];
    },

    async getAll() {
        const result = await pool.query(
            'SELECT * FROM competitions ORDER BY start_date DESC'
        );
        return result.rows;
    },

    async getByStatus(status) {
        const result = await pool.query(
            'SELECT * FROM competitions WHERE status = $1 ORDER BY start_date ASC',
            [status]
        );
        return result.rows;
    },

    async updateStatus(id, status) {
        const result = await pool.query(
            'UPDATE competitions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [status, id]
        );
        return result.rows[0];
    },

    async delete(id) {
        await pool.query('DELETE FROM competitions WHERE id = $1', [id]);
    },

    async getParticipants(competitionId) {
        const result = await pool.query(
            `SELECT cp.*, c.player_id, u.email, v.name as vip_level_name
       FROM competition_participants cp
       JOIN clients c ON cp.client_id = c.id
       JOIN users u ON c.user_id = u.id
       LEFT JOIN vip_levels v ON c.vip_level_id = v.id
       WHERE cp.competition_id = $1
       ORDER BY cp.total_deposits DESC`,
            [competitionId]
        );
        return result.rows;
    }
};
