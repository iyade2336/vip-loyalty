import pool from '../config/database.js';

export const getLeaderboard = async (limit = 50) => {
    try {
        const result = await pool.query(
            `SELECT 
         c.id,
         c.player_id,
         c.total_deposits,
         c.vip_points,
         u.email,
         v.name as vip_level_name,
         v.badge_color,
         v.rank as vip_rank,
         ROW_NUMBER() OVER (ORDER BY c.total_deposits DESC) as position
       FROM clients c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN vip_levels v ON c.vip_level_id = v.id
       ORDER BY c.total_deposits DESC
       LIMIT $1`,
            [limit]
        );

        return result.rows;
    } catch (error) {
        console.error('Error fetching leaderboard:', error);
        throw error;
    }
};

export const getClientRank = async (clientId) => {
    try {
        const result = await pool.query(
            `WITH ranked_clients AS (
         SELECT id, ROW_NUMBER() OVER (ORDER BY total_deposits DESC) as position
         FROM clients
       )
       SELECT position FROM ranked_clients WHERE id = $1`,
            [clientId]
        );

        return result.rows[0]?.position || null;
    } catch (error) {
        console.error('Error fetching client rank:', error);
        throw error;
    }
};
