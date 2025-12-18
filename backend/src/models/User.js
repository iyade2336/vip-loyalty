import pool from '../config/database.js';

export const User = {
    async create({ email, password_hash, role, promo_code = null, credit_limit = 0 }) {
        const result = await pool.query(
            `INSERT INTO users (email, password_hash, role, promo_code, credit_limit, credit_used)
       VALUES ($1, $2, $3, $4, $5, 0)
       RETURNING id, email, role, credit_limit, credit_used, promo_code, created_at`,
            [email, password_hash, role, promo_code, credit_limit]
        );
        return result.rows[0];
    },

    async findByEmail(email) {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );
        return result.rows[0];
    },

    async findById(id) {
        const result = await pool.query(
            'SELECT id, email, role, credit_limit, credit_used, promo_code, created_at FROM users WHERE id = $1',
            [id]
        );
        return result.rows[0];
    },

    async findByPromoCode(promoCode) {
        const result = await pool.query(
            'SELECT * FROM users WHERE promo_code = $1 AND role = $2',
            [promoCode, 'agent']
        );
        return result.rows[0];
    },

    async updateCreditUsed(userId, amount) {
        const result = await pool.query(
            'UPDATE users SET credit_used = credit_used + $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING credit_used',
            [amount, userId]
        );
        return result.rows[0];
    },

    async updateCreditLimit(userId, newLimit) {
        const result = await pool.query(
            'UPDATE users SET credit_limit = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [newLimit, userId]
        );
        return result.rows[0];
    },

    async getAllAgents() {
        const result = await pool.query(
            `SELECT id, email, promo_code, credit_limit, credit_used, created_at 
       FROM users WHERE role = 'agent' ORDER BY created_at DESC`
        );
        return result.rows;
    },

    async delete(userId) {
        await pool.query('DELETE FROM users WHERE id = $1', [userId]);
    }
};
