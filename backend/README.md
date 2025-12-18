# VIP Loyalty Platform - Backend

Complete Node.js/Express REST API for the VIP Loyalty Platform MVP.

## Features

- **Multi-role Authentication** (Admin, Agent, Client)
- **JWT Token-based Security**
- **Agent Credit Management**
- **VIP Level System** (Bronze, Silver, Gold, Platinum)
- **Leaderboard Rankings**
- **Competition System** (Deposit-based, Commitment-based, Random Draw)
- **TopUp Request Workflow**
- **Telegram Notifications**

## Setup

### Prerequisites
- **Node.js** v18+ 
- **PostgreSQL** v14+

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set your database credentials and JWT secret.

3. **Create Database:**
   ```sql
   createdb vip_loyalty
   ```

4. **Run Migrations:**
   ```bash
   npm run migrate
   ```

5. **Start Development Server:**
   ```bash
   npm run dev
   ```

Server will run on http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile (authenticated)

### Admin Routes (require admin role)
- `GET /api/admin/agents` - List all agents
- `POST /api/admin/agents` - Create new agent
- `PATCH /api/admin/agents/:id/credit` - Update agent credit limit
- `DELETE /api/admin/agents/:id` - Delete agent
- `GET /api/admin/clients` - List all clients
- `GET /api/admin/topups` - List all topup requests
- `GET /api/admin/topups/pending` - Get pending topup requests
- `PATCH /api/admin/topups/:id/approve` - Approve topup
- `PATCH /api/admin/topups/:id/reject` - Reject topup
- `POST /api/admin/competitions` - Create competition
- `DELETE /api/admin/competitions/:id` - Delete competition
- `GET /api/admin/vip-levels` - Get VIP levels

### Agent Routes (require agent role)
- `GET /api/agent/clients` - Get my clients
- `POST /api/agent/topups` - Create topup request
- `GET /api/agent/topups` - Get my topup requests
- `GET /api/agent/credit` - Get credit status

### Client Routes (require client role)
- `GET /api/client/dashboard` - Get dashboard data
- `GET /api/client/topup-history` - Get topup history
- `GET /api/client/competitions` - Get my competitions
- `POST /api/client/competitions/:id/join` - Join competition
- `GET /api/client/vip-levels` - Get VIP levels

### Public Routes (authenticated)
- `GET /api/leaderboard` - Get leaderboard
- `GET /api/competitions` - List all competitions
- `GET /api/competitions/:id` - Get competition details

## Database Schema

See migration files in `src/db/migrations/` for complete schema.

## Default Admin Account

```
Email: admin@viployalty.com
Password: Admin@123456
```

**Change this immediately in production!**

## Production Deployment

See deployment instructions in main README.md for Render deployment.

## License

MIT
