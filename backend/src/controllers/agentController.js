import pool from '../config/database.js';
import { Client } from '../models/Client.js';
import { TopupRequest } from '../models/TopupRequest.js';
import { AppError } from '../middleware/errorHandler.js';
import { checkCreditLimit, reserveCredit } from '../services/creditService.js';

export const addClient = async (req, res, next) => {
    try {
        // This endpoint is for agents to manually add client records
        // In practice, clients register themselves via /auth/register
        const { email, player_id, platform } = req.body;
        const agentPromoCode = req.user.promo_code;

        res.json({
            success: true,
            message: 'Clients should register via the registration page using your promo code',
            data: { promo_code: agentPromoCode }
        });
    } catch (error) {
        next(error);
    }
};

export const getMyClients = async (req, res, next) => {
    try {
        const agentPromoCode = req.user.promo_code;

        // Find all clients registered with this agent's promo code
        const result = await pool.query(
            `SELECT c.*, u.email, v.name as vip_level_name, v.badge_color
       FROM clients c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN vip_levels v ON c.vip_level_id = v.id
       WHERE c.registered_promo_code = $1
       ORDER BY c.created_at DESC`,
            [agentPromoCode]
        );

        res.json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        next(error);
    }
};

export const createTopup = async (req, res, next) => {
    try {
        const { client_id, player_id, platform, promo_code, amount, price } = req.body;
        const agentId = req.user.id;

        // Check credit limit
        await checkCreditLimit(agentId, parseFloat(price));

        // Verify client exists
        const client = await Client.findById(client_id);
        if (!client) {
            throw new AppError('Client not found', 404);
        }

        // Reserve credit
        await reserveCredit(agentId, parseFloat(price));

        // Create topup request
        const topup = await TopupRequest.create({
            agent_id: agentId,
            client_id,
            player_id,
            platform,
            promo_code,
            amount: parseFloat(amount),
            price: parseFloat(price)
        });

        res.status(201).json({
            success: true,
            message: 'TopUp request created successfully',
            data: topup
        });
    } catch (error) {
        next(error);
    }
};

export const getMyTopups = async (req, res, next) => {
    try {
        const topups = await TopupRequest.getByAgent(req.user.id);

        res.json({
            success: true,
            data: topups
        });
    } catch (error) {
        next(error);
    }
};

export const getCreditStatus = async (req, res, next) => {
    try {
        const { credit_limit, credit_used } = req.user;

        res.json({
            success: true,
            data: {
                credit_limit,
                credit_used,
                available_credit: credit_limit - credit_used
            }
        });
    } catch (error) {
        next(error);
    }
};
