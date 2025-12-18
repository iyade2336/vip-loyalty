import { Competition } from '../models/Competition.js';

export const getAllCompetitions = async (req, res, next) => {
    try {
        const { status } = req.query;

        let competitions;
        if (status) {
            competitions = await Competition.getByStatus(status);
        } else {
            competitions = await Competition.getAll();
        }

        res.json({
            success: true,
            data: competitions
        });
    } catch (error) {
        next(error);
    }
};

export const getCompetitionById = async (req, res, next) => {
    try {
        const { competitionId } = req.params;

        const competition = await Competition.findById(competitionId);
        if (!competition) {
            return res.status(404).json({
                success: false,
                message: 'Competition not found'
            });
        }

        const participants = await Competition.getParticipants(competitionId);

        res.json({
            success: true,
            data: {
                ...competition,
                participants
            }
        });
    } catch (error) {
        next(error);
    }
};
