import express from 'express';
import { getLeaderboardData } from '../controllers/leaderboardController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getLeaderboardData);

export default router;
