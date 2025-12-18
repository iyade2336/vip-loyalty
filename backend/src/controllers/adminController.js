import bcrypt from 'bcrypt';
import { User } from '../models/User.js';
import { Client } from '../models/Client.js';
import { TopupRequest } from '../models/TopupRequest.js';
import { Competition } from '../models/Competition.js';
import { VipLevel } from '../models/VipLevel.js';
import { AppError } from '../middleware/errorHandler.js';
import { reserveCredit, releaseCredit } from '../services/creditService.js';
import { checkAndUpgradeVipLevel } from '../services/vipService.js';
import { notifyNewCompetition } from '../utils/notifications.js';

// Agent Management
export const getAllAgents = async (req, res, next) => {
    try {
        const agents = await User.getAllAgents();
        res.json({ success: true, data: agents });
    } catch (error) {
        next(error);
    }
};

export const createAgent = async (req, res, next) => {
    try {
        const { email, password, promo_code, credit_limit } = req.body;

        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            throw new AppError('Email already registered', 400);
        }

        const existingPromo = await User.findByPromoCode(promo_code);
        if (existingPromo) {
            throw new AppError('Promo code already in use', 400);
        }

        const password_hash = await bcrypt.hash(password, 10);

        const agent = await User.create({
            email,
            password_hash,
            role: 'agent',
            promo_code,
            credit_limit: credit_limit || 10000
        });

        res.status(201).json({
            success: true,
            message: 'Agent created successfully',
            data: agent
        });
    } catch (error) {
        next(error);
    }
};

export const updateAgentCredit = async (req, res, next) => {
    try {
        const { agentId } = req.params;
        const { credit_limit } = req.body;

        const agent = await User.updateCreditLimit(agentId, credit_limit);

        res.json({
            success: true,
            message: 'Agent credit limit updated',
            data: agent
        });
    } catch (error) {
        next(error);
    }
};

export const deleteAgent = async (req, res, next) => {
    try {
        const { agentId } = req.params;
        await User.delete(agentId);
        res.json({ success: true, message: 'Agent deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Client Management
export const getAllClients = async (req, res, next) => {
    try {
        const clients = await Client.getAll();
        res.json({ success: true, data: clients });
    } catch (error) {
        next(error);
    }
};

// TopUp Management
export const getAllTopups = async (req, res, next) => {
    try {
        const topups = await TopupRequest.getAll();
        res.json({ success: true, data: topups });
    } catch (error) {
        next(error);
    }
};

export const getPendingTopups = async (req, res, next) => {
    try {
        const topups = await TopupRequest.getPending();
        res.json({ success: true, data: topups });
    } catch (error) {
        next(error);
    }
};

export const approveTopup = async (req, res, next) => {
    try {
        const { topupId } = req.params;

        const topup = await TopupRequest.findById(topupId);
        if (!topup) {
            throw new AppError('TopUp request not found', 404);
        }

        if (topup.status !== 'pending') {
            throw new AppError('TopUp request already processed', 400);
        }

        // Update topup status
        await TopupRequest.updateStatus(topupId, 'approved', req.user.id);

        // Update client deposits and VIP points
        await Client.updateDeposits(topup.client_id, parseFloat(topup.amount));

        // Check and upgrade VIP level
        await checkAndUpgradeVipLevel(topup.client_id);

        res.json({
            success: true,
            message: 'TopUp request approved'
        });
    } catch (error) {
        next(error);
    }
};

export const rejectTopup = async (req, res, next) => {
    try {
        const { topupId } = req.params;

        const topup = await TopupRequest.findById(topupId);
        if (!topup) {
            throw new AppError('TopUp request not found', 404);
        }

        if (topup.status !== 'pending') {
            throw new AppError('TopUp request already processed', 400);
        }

        // Update topup status
        await TopupRequest.updateStatus(topupId, 'rejected', req.user.id);

        // Release agent credit
        await releaseCredit(topup.agent_id, parseFloat(topup.price));

        res.json({
            success: true,
            message: 'TopUp request rejected'
        });
    } catch (error) {
        next(error);
    }
};

// Competition Management
export const createCompetition = async (req, res, next) => {
    try {
        const { title, description, type, min_deposit, max_participants, prizes, start_date, end_date } = req.body;

        const competition = await Competition.create({
            title,
            description,
            type,
            min_deposit: min_deposit || null,
            max_participants: max_participants || null,
            prizes: JSON.stringify(prizes),
            start_date,
            end_date
        });

        // Send Telegram notification
        await notifyNewCompetition(competition);

        res.status(201).json({
            success: true,
            message: 'Competition created successfully',
            data: competition
        });
    } catch (error) {
        next(error);
    }
};

export const deleteCompetition = async (req, res, next) => {
    try {
        const { competitionId } = req.params;
        await Competition.delete(competitionId);
        res.json({ success: true, message: 'Competition deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// VIP Levels
export const getVipLevels = async (req, res, next) => {
    try {
        const levels = await VipLevel.getAll();
        res.json({ success: true, data: levels });
    } catch (error) {
        next(error);
    }
};
