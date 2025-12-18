import express from 'express';
import { body } from 'express-validator';
import {
    getAllAgents,
    createAgent,
    updateAgentCredit,
    deleteAgent,
    getAllClients,
    getAllTopups,
    getPendingTopups,
    approveTopup,
    rejectTopup,
    createCompetition,
    deleteCompetition,
    getVipLevels
} from '../controllers/adminController.js';
import { authenticate } from '../middleware/auth.js';
import { isAdmin } from '../middleware/roleCheck.js';
import { validate } from '../utils/validation.js';

const router = express.Router();

// All routes require admin authentication
router.use(authenticate, isAdmin);

// Agent Management
router.get('/agents', getAllAgents);
router.post('/agents',
    [
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
        body('promo_code').notEmpty().withMessage('Promo code is required'),
        body('credit_limit').optional().isNumeric().withMessage('Credit limit must be a number'),
        validate
    ],
    createAgent
);
router.patch('/agents/:agentId/credit',
    [
        body('credit_limit').isNumeric().withMessage('Credit limit must be a number'),
        validate
    ],
    updateAgentCredit
);
router.delete('/agents/:agentId', deleteAgent);

// Client Management
router.get('/clients', getAllClients);

// TopUp Management
router.get('/topups', getAllTopups);
router.get('/topups/pending', getPendingTopups);
router.patch('/topups/:topupId/approve', approveTopup);
router.patch('/topups/:topupId/reject', rejectTopup);

// Competition Management
router.post('/competitions',
    [
        body('title').notEmpty().withMessage('Title is required'),
        body('type').isIn(['deposit_based', 'commitment_based', 'random_draw']).withMessage('Invalid competition type'),
        body('start_date').isISO8601().withMessage('Valid start date is required'),
        body('end_date').isISO8601().withMessage('Valid end date is required'),
        validate
    ],
    createCompetition
);
router.delete('/competitions/:competitionId', deleteCompetition);

// VIP Levels
router.get('/vip-levels', getVipLevels);

export default router;
