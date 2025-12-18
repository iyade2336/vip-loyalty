import { Client } from '../models/Client.js';
import { CompetitionParticipant } from '../models/CompetitionParticipant.js';
import { Competition } from '../models/Competition.js';
import { VipLevel } from '../models/VipLevel.js';
import { getClientRank } from '../services/leaderboardService.js';
import { AppError } from '../middleware/errorHandler.js';

export const getDashboard = async (req, res, next) => {
    try {
        const client = await Client.findByUserId(req.user.id);

        if (!client) {
            throw new AppError('Client profile not found', 404);
        }

        // Get client rank
        const rank = await getClientRank(client.id);

        // Get active competitions
        const activeCompetitions = await Competition.getByStatus('active');

        res.json({
            success: true,
            data: {
                client,
                rank,
                active_competitions_count: activeCompetitions.length
            }
        });
    } catch (error) {
        next(error);
    }
};

export const getTopupHistory = async (req, res, next) => {
    try {
        const client = await Client.findByUserId(req.user.id);

        if (!client) {
            throw new AppError('Client profile not found', 404);
        }

        const history = await Client.getTopupHistory(client.id);

        res.json({
            success: true,
            data: history
        });
    } catch (error) {
        next(error);
    }
};

export const getMyCompetitions = async (req, res, next) => {
    try {
        const client = await Client.findByUserId(req.user.id);

        if (!client) {
            throw new AppError('Client profile not found', 404);
        }

        const competitions = await CompetitionParticipant.getByClient(client.id);

        res.json({
            success: true,
            data: competitions
        });
    } catch (error) {
        next(error);
    }
};

export const joinCompetition = async (req, res, next) => {
    try {
        const { competitionId } = req.params;

        const client = await Client.findByUserId(req.user.id);

        if (!client) {
            throw new AppError('Client profile not found', 404);
        }

        const competition = await Competition.findById(competitionId);
        if (!competition) {
            throw new AppError('Competition not found', 404);
        }

        if (competition.status !== 'active' && competition.status !== 'upcoming') {
            throw new AppError('Competition is not available for joining', 400);
        }

        // Check participant limit
        if (competition.max_participants) {
            const participants = await Competition.getParticipants(competitionId);
            if (participants.length >= competition.max_participants) {
                throw new AppError('Competition is full', 400);
            }
        }

        await CompetitionParticipant.join(competitionId, client.id);

        res.json({
            success: true,
            message: 'Successfully joined competition'
        });
    } catch (error) {
        next(error);
    }
};

export const getVipLevels = async (req, res, next) => {
    try {
        const levels = await VipLevel.getAll();
        res.json({ success: true, data: levels });
    } catch (error) {
        next(error);
    }
};
