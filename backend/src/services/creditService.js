import { User } from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';

export const checkCreditLimit = async (agentId, requestedAmount) => {
    try {
        const agent = await User.findById(agentId);

        if (!agent) {
            throw new AppError('Agent not found', 404);
        }

        const availableCredit = agent.credit_limit - agent.credit_used;

        if (requestedAmount > availableCredit) {
            throw new AppError(
                `Insufficient credit. Available: ${availableCredit}, Requested: ${requestedAmount}`,
                400
            );
        }

        return {
            success: true,
            availableCredit,
            creditLimit: agent.credit_limit,
            creditUsed: agent.credit_used
        };
    } catch (error) {
        throw error;
    }
};

export const reserveCredit = async (agentId, amount) => {
    try {
        await checkCreditLimit(agentId, amount);
        const result = await User.updateCreditUsed(agentId, amount);
        return result;
    } catch (error) {
        throw error;
    }
};

export const releaseCredit = async (agentId, amount) => {
    try {
        const result = await User.updateCreditUsed(agentId, -amount);
        return result;
    } catch (error) {
        throw error;
    }
};
