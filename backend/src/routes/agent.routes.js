import express from 'express';
import { body } from 'express-validator';
import {
    getMyClients,
    createTopup,
    getMyTopups,
    getCreditStatus
} from '../controllers/agentController.js';
import { authenticate } from '../middleware/auth.js';
import { isAgent } from '../middleware/roleCheck.js';
import { validate } from '../utils/validation.js';

const router = express.Router();

// All routes require agent authentication
router.use(authenticate, isAgent);

router.get('/clients', getMyClients);

router.post('/topups',
    [
        body('client_id').notEmpty().withMessage('Client ID is required'),
        body('player_id').notEmpty().withMessage('Player ID is required'),
        body('platform').notEmpty().withMessage('Platform is required'),
        body('promo_code').notEmpty().withMessage('Promo code is required'),
        body('amount').isNumeric().withMessage('Amount must be a number'),
        body('price').isNumeric().withMessage('Price must be a number'),
        validate
    ],
    createTopup
);

router.get('/topups', getMyTopups);
router.get('/credit', getCreditStatus);

export default router;
