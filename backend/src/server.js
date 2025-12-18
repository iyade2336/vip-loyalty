import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import env from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { updateCompetitionStatuses } from './services/competitionService.js';

// Routes
import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import agentRoutes from './routes/agent.routes.js';
import clientRoutes from './routes/client.routes.js';
import leaderboardRoutes from './routes/leaderboard.routes.js';
import competitionRoutes from './routes/competition.routes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/agent', agentRoutes);
app.use('/api/client', clientRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/competitions', competitionRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Competition status updater (runs every 5 minutes)
setInterval(async () => {
    await updateCompetitionStatuses();
}, 5 * 60 * 1000);

const PORT = env.port;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Environment: ${env.nodeEnv}`);
    console.log(`🔗 CORS enabled for: ${env.corsOrigin}`);
});

export default app;
