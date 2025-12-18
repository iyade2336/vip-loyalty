import pool from '../config/database.js';

export const TopupRequest = {
    async create({ agent_id, client_id, player_id, platform, promo_code, amount, price }) {
        const result = await pool.query(
            `INSERT INTO topup_requests (agent_id, client_id, player_id, platform, promo_code, amount, price, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending')
       RETURNING *`,
            [agent_id, client_id, player_id, platform, promo_code, amount, price]
        );
        return result.rows[0];
    },

    async findById(id) {
        const result = await pool.query(
            `SELECT t.*, 
              u.email as agent_email,
              c.player_id as client_player_id,
              cu.email as client_email
       FROM topup_requests t
       JOIN users u ON t.agent_id = u.id
       JOIN clients c ON t.client_id = c.id
       JOIN users cu ON c.user_id = cu.id
       WHERE t.id = $1`,
            [id]
        );
        return result.rows[0];
    },

    async getAll() {
        const result = await pool.query(
            `SELECT t.*, 
              u.email as agent_email,
              cu.email as client_email
       FROM topup_requests t
       JOIN users u ON t.agent_id = u.id
       JOIN clients c ON t.client_id = c.id
       JOIN users cu ON c.user_id = cu.id
       ORDER BY t.created_at DESC`
        );
        return result.rows;
    },

    async getPending() {
        const result = await pool.query(
            `SELECT t.*, 
              u.email as agent_email,
              cu.email as client_email
       FROM topup_requests t
       JOIN users u ON t.agent_id = u.id
       JOIN clients c ON t.client_id = c.id
       JOIN users cu ON c.user_id = cu.id
       WHERE t.status = 'pending'
       ORDER BY t.created_at DESC`
        );
        return result.rows;
    },

    async getByAgent(agentId) {
        const result = await pool.query(
            `SELECT t.*, cu.email as client_email
       FROM topup_requests t
       JOIN clients c ON t.client_id = c.id
       JOIN users cu ON c.user_id = cu.id
       WHERE t.agent_id = $1
       ORDER BY t.created_at DESC`,
            [agentId]
        );
        return result.rows;
    },

    async updateStatus(id, status, approvedBy = null) {
        const result = await pool.query(
            `UPDATE topup_requests 
       SET status = $1, approved_by = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
            [status, approvedBy, id]
        );
        return result.rows[0];
    }
};
