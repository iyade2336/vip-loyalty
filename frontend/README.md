# VIP Loyalty Platform - Frontend

Modern, beautiful React frontend with animated VIP badges and dark theme.

## Features

- Beautiful dark theme with gradient effects
- Animated VIP badges with glow and particle effects
- Role-based dashboards (Admin, Agent, Client)
- Real-time leaderboard with podium display
- Competition system with filtering
- Responsive design
-JWT authentication

## Setup

### Prerequisites
- Node.js v18+

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

Frontend will run on http://localhost:5173

4. **Build for production:**
   ```bash
   npm run build
   ```

## Pages

- **Login** - `/login`
- **Register** - `/register`
- **Client Dashboard** - `/client/dashboard` - VIP status, stats, player info
- **Leaderboard** - `/leaderboard` - Top players with podium
- **Competitions** - `/competitions` - Browse and join competitions

## Components

### VipBadge
Animated VIP badge component with customizable size and effects.

```jsx
<VipBadge level="Gold" size="lg" animated={true} />
```

**Props:**
- `level`: 'Bronze' | 'Silver' | 'Gold' | 'Platinum'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `animated`: boolean
- `showLabel`: boolean

## Design System

See `src/styles/index.css` for the complete design system including:
- Color palette
- Typography
- Spacing
- Components
- Utilities

## Tech Stack

- React 18
- React Router v6
- Axios
- Vite
- CSS3 with animations

## License

MIT
