import pool from '../config/database.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const runMigrations = async () => {
    console.log("Connecting to DB:", process.env.DATABASE_URL);

    try {
        console.log('🔄 Starting database migrations...');

        const migrationsDir = path.join(__dirname, 'migrations');
        const files = fs.readdirSync(migrationsDir).sort();

        for (const file of files) {
            if (file.endsWith('.sql')) {
                console.log(`  Running migration: ${file}`);
                const filePath = path.join(migrationsDir, file);
                const sql = fs.readFileSync(filePath, 'utf8');
                await pool.query(sql);
                console.log(`  ✅ ${file} completed`);
            }
        }

        // Seed admin user
        console.log('🔄 Seeding admin user...');
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@viployalty.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
        const adminPasswordHash = await bcrypt.hash(adminPassword, 10);

        await pool.query(
            `INSERT INTO users (email, password_hash, role)
       VALUES ($1, $2, 'admin')
       ON CONFLICT (email) DO NOTHING`,
            [adminEmail, adminPasswordHash]
        );

        console.log('✅ All migrations completed successfully');
        console.log(`\n📋 Admin Credentials:\n   Email: ${adminEmail}\n   Password: ${adminPassword}\n`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
    console.log("Connecting to DB:", process.env.DATABASE_URL);

};

runMigrations();
