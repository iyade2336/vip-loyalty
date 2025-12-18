import bcrypt from 'bcrypt';
import { User } from '../models/User.js';
import { Client } from '../models/Client.js';
import { generateToken } from '../utils/jwt.js';
import { AppError } from '../middleware/errorHandler.js';

export const register = async (req, res, next) => {
    try {
        const { email, password, role, player_id, platform, promo_code } = req.body;

        // Validate promo code for clients
        if (role === 'client') {
            if (!promo_code) {
                throw new AppError('Promo code is required for client registration', 400);
            }

            const agent = await User.findByPromoCode(promo_code);
            if (!agent) {
                throw new AppError('Invalid promo code', 400);
            }
        }

        // Check if user exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            throw new AppError('Email already registered', 400);
        }

        // Hash password
        const password_hash = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            email,
            password_hash,
            role: role || 'client',
            promo_code: role === 'agent' ? promo_code : null,
            credit_limit: role === 'agent' ? 10000 : 0
        });

        // Create client profile if role is client
        if (role === 'client' || !role) {
            await Client.create({
                user_id: user.id,
                player_id: player_id || '',
                platform: platform || '',
                registered_promo_code: promo_code
            });
        }

        const token = generateToken({ userId: user.id, role: user.role });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role
                },
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findByEmail(email);
        if (!user) {
            throw new AppError('Invalid credentials', 401);
        }

        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        if (!isValidPassword) {
            throw new AppError('Invalid credentials', 401);
        }

        const token = generateToken({ userId: user.id, role: user.role });

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role
                },
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

export const getProfile = async (req, res, next) => {
    try {
        const user = req.user;

        let profile = { ...user };

        // Get client data if user is a client
        if (user.role === 'client') {
            const client = await Client.findByUserId(user.id);
            profile.client = client;
        }

        res.json({
            success: true,
            data: profile
        });
    } catch (error) {
        next(error);
    }
};
