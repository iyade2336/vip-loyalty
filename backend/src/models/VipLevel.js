import pool from '../config/database.js';

export const VipLevel = {
    async getAll() {
        const result = await pool.query(
            'SELECT * FROM vip_levels ORDER BY rank ASC'
        );
        return result.rows;
    },

    async findById(id) {
        const result = await pool.query(
            'SELECT * FROM vip_levels WHERE id = $1',
            [id]
        );
        return result.rows[0];
    },

    async findByPoints(points) {
        const result = await pool.query(
            `SELECT * FROM vip_levels 
       WHERE min_points <= $1 AND (max_points IS NULL OR max_points >= $1)
       ORDER BY rank DESC LIMIT 1`,
            [points]
        );
        return result.rows[0];
    }
};
