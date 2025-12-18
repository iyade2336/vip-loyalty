import { getLeaderboard } from '../services/leaderboardService.js';

export const getLeaderboardData = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const leaderboard = await getLeaderboard(limit);

        res.json({
            success: true,
            data: leaderboard
        });
    } catch (error) {
        next(error);
    }
};
