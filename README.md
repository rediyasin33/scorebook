# Scorebook

Scorebook – track and manage scores with ease.

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

### Development

Run the development server (frontend + backend):
```bash
npm run dev
```

This will start:
- Frontend (Vite): http://localhost:5173
- Backend (Express): http://localhost:5000

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:server` - Start only the backend server
- `npm run dev:client` - Start only the frontend (Vite)
- `npm run build` - Build the frontend for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Project Structure

```
├── public/              # Static assets
├── src/                 # Frontend source code
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── types/          # TypeScript types
│   ├── App.tsx         # Root component
│   └── main.tsx        # Entry point
├── server/             # Backend source code
│   ├── routes/         # Express routes
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Express middleware
│   ├── types/          # TypeScript types
│   └── index.ts        # Server entry point
├── package.json        # Project dependencies
├── vite.config.ts      # Vite configuration
└── tsconfig.json       # TypeScript configuration
```

### Features

- 📊 Score tracking and management
- 🏆 Certificate management
- 📈 Data visualization with charts
- 👥 Student/member roster
- 🔍 Search and filtering
- 📱 Responsive design
