import { Competition } from '../models/Competition.js';
import { CompetitionParticipant } from '../models/CompetitionParticipant.js';
import { notifyCompetitionWinner } from '../utils/notifications.js';

export const determineWinners = async (competitionId) => {
    try {
        const competition = await Competition.findById(competitionId);

        if (!competition) {
            throw new Error('Competition not found');
        }

        const participants = await Competition.getParticipants(competitionId);

        if (participants.length === 0) {
            console.log('No participants in competition');
            return [];
        }

        let winners = [];

        switch (competition.type) {
            case 'deposit_based':
                // Top depositors win
                winners = participants
                    .sort((a, b) => b.total_deposits - a.total_deposits)
                    .slice(0, competition.prizes?.length || 1);
                break;

            case 'commitment_based':
                // Those who met minimum deposit requirement
                winners = participants.filter(p => p.total_deposits >= competition.min_deposit);
                break;

            case 'random_draw':
                // Random selection
                const shuffled = [...participants].sort(() => 0.5 - Math.random());
                winners = shuffled.slice(0, competition.prizes?.length || 1);
                break;

            default:
                throw new Error('Unknown competition type');
        }

        // Award prizes
        const prizes = competition.prizes || [];
        for (let i = 0; i < winners.length && i < prizes.length; i++) {
            await CompetitionParticipant.setWinner(
                competitionId,
                winners[i].client_id,
                prizes[i].description || prizes[i]
            );

            // Send notification
            try {
                await notifyCompetitionWinner(
                    { email: winners[i].email },
                    competition,
                    prizes[i].description || prizes[i]
                );
            } catch (notifError) {
                console.error('Failed to send winner notification:', notifError);
            }
        }

        return winners;
    } catch (error) {
        console.error('Error determining winners:', error);
        throw error;
    }
};

export const updateCompetitionStatuses = async () => {
    try {
        const now = new Date();

        // Start upcoming competitions
        await pool.query(
            `UPDATE competitions 
       SET status = 'active', updated_at = CURRENT_TIMESTAMP
       WHERE status = 'upcoming' AND start_date <= $1`,
            [now]
        );

        // Complete active competitions
        const completedCompetitions = await pool.query(
            `UPDATE competitions 
       SET status = 'completed', updated_at = CURRENT_TIMESTAMP
       WHERE status = 'active' AND end_date <= $1
       RETURNING id`,
            [now]
        );

        // Determine winners for completed competitions
        for (const comp of completedCompetitions.rows) {
            await determineWinners(comp.id);
        }

        console.log('✅ Competition statuses updated');
    } catch (error) {
        console.error('Error updating competition statuses:', error);
    }
};
