import express from 'express';
import { getAllCompetitions, getCompetitionById } from '../controllers/competitionController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getAllCompetitions);
router.get('/:competitionId', authenticate, getCompetitionById);

export default router;
