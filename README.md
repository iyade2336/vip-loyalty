# VIP Loyalty Platform - Complete MVP

A full-stack web application for managing VIP loyalty programs with agent/client management, competitions, and real-time leaderboards.

## 🌟 Features

### Multi-Role System
- **Admin**: Manage agents, clients, topup requests, VIP levels, and competitions
- **Agent**: Add clients, submit topup requests with credit limit enforcement
- **Client**: View VIP status, leaderboard rankings, topup history, and join competitions

### VIP Level System
- 4 Tiers: Bronze, Silver, Gold, Platinum
- Animated badges with glow effects and particles
- Automatic upgrades based on deposit points
- Visual progress tracking

### Leaderboard
- Real-time rankings by total deposits
- Podium display for top 3 players
- VIP level integration
- Responsive table view

### Competition System
- **3 Competition Types:**
  - Deposit-based: Top depositors win
  - Commitment-based: Meet minimum deposit requirement
  - Random draw: Random selection from participants
- Automated status management
- Prize distribution
- Telegram notifications

### Agent Credit Management
- Credit limit per agent
- Automatic credit reservation on topup creation
- Credit release on rejection
- Real-time availability tracking

### Beautiful UI
- Modern dark theme with gradients
- Smooth animations and transitions
- Glassmorphism effects
- Fully responsive design
- Premium aesthetics

## 📁 Project Structure

```
vip-loyalty-platform/
│
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── config/         # Database & env config
│   │   ├── middleware/     # Auth, roles, errors
│   │   ├── models/         # 6 database models
│   │   ├── services/       # Business logic
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API routes
│   │   ├── db/
│   │   │   └── migrations/ # SQL migrations
│   │   └── server.js
│   └── package.json
│
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API client
│   │   ├── context/       # React Context
│   │   ├── styles/        # CSS + animations
│   │   └── App.jsx
│   └── package.json
│
├── telegram-bot/          # Telegram integration
│   ├── bot.js
│   └── package.json
│
├── render.yaml            # Render deployment config
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- PostgreSQL v14+
- Git

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/vip-loyalty-platform.git
cd vip-loyalty-platform

# Install backend dependencies
cd backend
npm install
cp .env.example .env

# Install frontend dependencies
cd ../frontend
npm install
cp .env.example .env
```

### 2. Configure Environment

**Backend (.env):**
```env
DATABASE_URL=postgresql://user:password@localhost:5432/vip_loyalty
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:5173
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Setup Database

```bash
# Create database
createdb vip_loyalty

# Run migrations
cd backend
npm run migrate
```

### 4. Run Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev        # Runs on http://localhost:5000

# Terminal 2 - Frontend
cd frontend
npm run dev        # Runs on http://localhost:5173
```

### 5. Access Application

- **Frontend**: http://localhost:5173
- **API Health**: http://localhost:5000/health

**Default Admin Login:**
- Email: `admin@viployalty.com`
- Password: `Admin@123456`

## 📦 Deployment

### Render.com (Free Tier)

See [Step 4: Deployment Guide](/.gemini/antigravity/brain/.../step4_deployment.md) for detailed instructions.

**Quick Deploy:**
1. Push code to GitHub
2. Connect repository to Render
3. Render auto-detects `render.yaml`
4. Services deploy automatically

## 📡 Telegram Integration

See [Step 5: Telegram Guide](/.gemini/antigravity/brain/.../step5_telegram.md) for setup.

**Quick Setup:**
1. Create bot with @BotFather
2. Get bot token
3. Add to backend .env
4. Notifications sent automatically

## 🗃️ Database Schema

- **users**: Multi-role authentication (admin/agent/client)
- **clients**: Client profiles with VIP tracking
- **vip_levels**: 4-tier VIP system
- **topup_requests**: Deposit request workflow
- **competitions**: Competition management
- **competition_participants**: Participation tracking

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile

### Admin (Role: admin)
- `GET /api/admin/agents` - List agents
- `POST /api/admin/agents` - Create agent
- `PATCH /api/admin/topups/:id/approve` - Approve topup
- `POST /api/admin/competitions` - Create competition

### Agent (Role: agent)
- `GET /api/agent/clients` - My clients
- `POST /api/agent/topups` - Create topup 
- `GET /api/agent/credit` - Credit status

### Client (Role: client)
- `GET /api/client/dashboard` - Dashboard data
- `GET /api/client/topup-history` - Topup history
- `POST /api/client/competitions/:id/join` - Join competition

### Public (Authenticated)
- `GET /api/leaderboard` - Leaderboard
- `GET /api/competitions` - List competitions

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- PostgreSQL
- JWT Authentication
- bcrypt for passwords
- node-telegram-bot-api

### Frontend
- React 18
- React Router v6
- Axios
- Vite
- CSS3 with animations

### DevOps
- Render.com
- Git/GitHub
- Environment variables

## 📸 Screenshots

*Add screenshots of:*
- Login page
- Client dashboard with animated VIP badge
- Leaderboard with podium
- Competitions page
- Admin panel

## 🎨 Design Features

- **Dark Theme**: Modern dark UI with vibrant accents
- **Animations**: Smooth transitions, floating effects, particles
- **VIP Badges**: Custom animated badges with glow and rotation
- **Responsive**: Works on mobile, tablet, and desktop
- **Glassmorphism**: Modern frosted glass effects
- **Gradients**: Beautiful color gradients throughout

## 🧪 Testing

```bash
# Backend tests (if implemented)
cd backend
npm test

# Frontend tests (if implemented)
cd frontend
npm test
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev    # Auto-reload with nodemon
```

### Frontend Development
```bash
cd frontend
npm run dev    # Hot reload with Vite
```

### Database Migrations

Create new migration:
```bash
cd backend/src/db/migrations
# Create new .sql file with naming: XXX_description.sql
```

Run migrations:
```bash
npm run migrate
```

## 📝 Environment Variables

### Backend
| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 5000) |
| `DATABASE_URL` | PostgreSQL connection | Yes |
| `JWT_SECRET` | JWT signing secret | Yes |
| `CORS_ORIGIN` | Allowed CORS origin | Yes |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token | No |

### Frontend
| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | Yes |

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file

## 👨‍💻 Author

Built with ❤️ using Google Antigravity

## 🙏 Acknowledgments

- Design inspiration from modern web apps
- VIP badge animations
- Render.com for free hosting
- Telegram for notification platform

---

**Need Help?** Check the detailed guides:
- [Step 1: Database Design](/docs/step1_database_design.md)
- [Step 2: Backend Guide](/docs/step2_backend_complete.md)
- [Step 3: Frontend Guide](/frontend/README.md)
- [Step 4: Deployment](/docs/step4_deployment.md)
- [Step 5: Telegram Setup](/docs/step5_telegram.md)
