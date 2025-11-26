# ClipLoom - AI-Powered Content Repurposing Platform

Transform once. Distribute everywhere. ClipLoom AI repurposes your blogs, videos, and audio into platform-ready assets in your brand voice—then publishes them with one click.

## Project Structure

```
cliploom-app/
├── frontend/          # React + TypeScript frontend application
│   ├── src/
│   │   ├── components/    # UI components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   ├── layout/    # Layout components
│   │   │   └── shared/    # Shared components
│   │   ├── pages/         # Page components
│   │   │   ├── marketing/ # Public marketing pages
│   │   │   ├── auth/      # Authentication pages
│   │   │   └── app/       # Dashboard pages
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and mock data
│   │   ├── styles/        # Global styles
│   │   └── types/         # TypeScript types
│   └── public/
├── backend/           # Future Python FastAPI backend (placeholder)
└── README.md
```

## Tech Stack

### Frontend
- **React 19** - UI framework with new compiler optimizations
- **TypeScript 5** - Type safety
- **Vite 7** - Build tool with instant HMR
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - Accessible component library (Radix UI based)
- **React Router v7** - Client-side routing
- **Motion** - Animation library (from Framer Motion)
- **Recharts** - Analytics charts
- **Lucide React** - Icon library

### Backend (Planned)
- **Python 3.11+**
- **FastAPI** - Modern async web framework
- **PostgreSQL** - Primary database
- **Redis** - Caching and queues

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Features

### Marketing Site
- Landing page with animated hero
- Features showcase
- How it works (6-step workflow)
- Pricing plans with comparison
- About page with team
- Blog with article grid
- Contact form

### Dashboard
- Overview with stats and activity
- Content library (grid/list view)
- Content upload (drag & drop, URL import)
- Recipes (pre-built and custom workflows)
- Brand settings (voice training)
- Platform integrations (12+)
- Analytics with charts
- Team management
- Account settings

## Design System

The app uses a custom "Loom Aesthetic" design system:

### Typography
- **Headings**: Instrument Serif
- **Body**: Geist
- **Code**: JetBrains Mono

### Theme Variations
- **Aurora** (Light): Warm cream backgrounds, gradient mesh, glass cards
- **Obsidian** (Dark): True black with noise texture, neon violet glow effects

Both themes are accessible via the theme toggle in the header.

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Quality
- ESLint for code linting
- TypeScript for type checking
- Prettier for code formatting (recommended)

## License

MIT License - see LICENSE file for details

---

Built with ❤️ for creators worldwide
