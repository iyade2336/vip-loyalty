import { VipLevel } from '../models/VipLevel.js';
import { Client } from '../models/Client.js';

export const checkAndUpgradeVipLevel = async (clientId) => {
    try {
        const client = await Client.findById(clientId);

        if (!client) {
            throw new Error('Client not found');
        }

        // Find appropriate VIP level based on points
        const newVipLevel = await VipLevel.findByPoints(client.vip_points);

        if (!newVipLevel) {
            console.log('No VIP level found for points:', client.vip_points);
            return client;
        }

        // Update if VIP level has changed
        if (newVipLevel.id !== client.vip_level_id) {
            console.log(`Upgrading client ${clientId} to VIP level: ${newVipLevel.name}`);
            await Client.updateVipLevel(clientId, newVipLevel.id);
            return { ...client, vip_level_id: newVipLevel.id, vip_level_name: newVipLevel.name };
        }

        return client;
    } catch (error) {
        console.error('Error upgrading VIP level:', error);
        throw error;
    }
};

export const calculateVipBenefits = (vipLevel) => {
    // Can be extended with various benefits
    return {
        multiplier: vipLevel.benefits_multiplier || 1.0,
        bonusPercentage: (vipLevel.benefits_multiplier - 1.0) * 100
    };
};
