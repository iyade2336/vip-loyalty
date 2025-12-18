import pool from '../config/database.js';

export const Client = {
    async create({ user_id, player_id, platform, registered_promo_code }) {
        const result = await pool.query(
            `INSERT INTO clients (user_id, player_id, platform, registered_promo_code, vip_level_id, total_deposits, vip_points)
       VALUES ($1, $2, $3, $4, (SELECT id FROM vip_levels WHERE rank = 1), 0, 0)
       RETURNING *`,
            [user_id, player_id, platform, registered_promo_code]
        );
        return result.rows[0];
    },

    async findByUserId(userId) {
        const result = await pool.query(
            `SELECT c.*, v.name as vip_level_name, v.badge_color, v.rank as vip_rank, v.min_points, v.max_points
       FROM clients c
       LEFT JOIN vip_levels v ON c.vip_level_id = v.id
       WHERE c.user_id = $1`,
            [userId]
        );
        return result.rows[0];
    },

    async findById(clientId) {
        const result = await pool.query(
            `SELECT c.*, u.email, v.name as vip_level_name, v.badge_color, v.rank as vip_rank
       FROM clients c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN vip_levels v ON c.vip_level_id = v.id
       WHERE c.id = $1`,
            [clientId]
        );
        return result.rows[0];
    },

    async getAll() {
        const result = await pool.query(
            `SELECT c.*, u.email, v.name as vip_level_name, v.badge_color
       FROM clients c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN vip_levels v ON c.vip_level_id = v.id
       ORDER BY c.created_at DESC`
        );
        return result.rows;
    },

    async updateDeposits(clientId, amount) {
        const result = await pool.query(
            `UPDATE clients 
       SET total_deposits = total_deposits + $1, 
           vip_points = vip_points + $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 
       RETURNING *`,
            [amount, clientId]
        );
        return result.rows[0];
    },

    async updateVipLevel(clientId, vipLevelId) {
        const result = await pool.query(
            'UPDATE clients SET vip_level_id = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [vipLevelId, clientId]
        );
        return result.rows[0];
    },

    async getTopupHistory(clientId) {
        const result = await pool.query(
            `SELECT t.*, u.email as agent_email 
       FROM topup_requests t
       JOIN users u ON t.agent_id = u.id
       WHERE t.client_id = $1 AND t.status = 'approved'
       ORDER BY t.created_at DESC`,
            [clientId]
        );
        return result.rows;
    }
};
