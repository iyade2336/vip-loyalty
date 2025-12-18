import express from 'express';
import {
    getDashboard,
    getTopupHistory,
    getMyCompetitions,
    joinCompetition,
    getVipLevels
} from '../controllers/clientController.js';
import { authenticate } from '../middleware/auth.js';
import { isClient } from '../middleware/roleCheck.js';

const router = express.Router();

// All routes require client authentication
router.use(authenticate, isClient);

router.get('/dashboard', getDashboard);
router.get('/topup-history', getTopupHistory);
router.get('/competitions', getMyCompetitions);
router.post('/competitions/:competitionId/join', joinCompetition);
router.get('/vip-levels', getVipLevels);

export default router;
