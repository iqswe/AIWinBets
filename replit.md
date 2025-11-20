# ScoreAI - AI Sports Betting Predictions Platform

## Overview

ScoreAI is an AI-powered sports betting prediction platform focused on football (soccer) matches. The application provides users with detailed match predictions, live scores, league standings, and comprehensive statistics. The platform leverages OpenAI's GPT-5 model to generate intelligent predictions based on team performance, recent form, and historical data. The interface is designed with Arabic language support (RTL layout) and follows modern sports data platform aesthetics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and caching
- Tailwind CSS for utility-first styling
- shadcn/ui component library (Radix UI primitives with custom styling)

**Design System:**
- RTL (Right-to-Left) layout for Arabic language support
- Custom theme system with light/dark mode support
- Typography: Inter (primary), Poppins (accent/headings)
- Color system based on HSL values with CSS variables
- Consistent spacing using Tailwind units (4, 6, 8, 12, 16)
- Responsive grid layouts (mobile-first approach)

**State Management:**
- React Query for server state (matches, predictions, stats, leagues)
- React Context for theme management
- Component-level state for UI interactions and filters

**Key Pages:**
- Home: Hero section with featured matches and quick stats
- Predictions: AI-powered match predictions with confidence levels
- Live: Real-time match tracking with auto-refresh (10-second intervals)
- Leagues: League standings and team statistics
- Match Detail: Comprehensive match information with head-to-head stats
- Stats: Platform performance metrics and accuracy tracking

### Backend Architecture

**Technology Stack:**
- Express.js as the HTTP server framework
- TypeScript for type safety across the stack
- In-memory storage implementation (MemStorage class)
- OpenAI API integration for AI predictions (GPT-5 model)

**API Design:**
- RESTful API endpoints under `/api` prefix
- Query parameter filtering for matches (league, date)
- Dedicated endpoints for predictions, stats, and team data
- Server-side logging for API requests

**Data Models:**
- Matches: Core entity with home/away teams, league info, scores, status
- Predictions: AI-generated probabilities and insights linked to matches
- Team Stats: Performance metrics, form, standings position
- Leagues: Competition information with country and season data

**Storage Strategy:**
- MemStorage class implements IStorage interface for data operations
- Seed data generated on server startup
- Combined operations for efficient data retrieval (e.g., matches with predictions)
- Support for filtering by status, league, and date ranges

**OpenAI Integration:**
- GPT-5 model for match prediction generation
- Structured prompts including team form, stats, and historical data
- Response parsing for probabilities, confidence levels, and insights
- Predicted score generation based on AI analysis

### Build and Deployment

**Development:**
- Vite dev server with HMR (Hot Module Replacement)
- TSX for running TypeScript server code in development
- Concurrent frontend and backend development
- Replit-specific plugins for runtime error handling and dev tooling

**Production:**
- Vite builds frontend to `dist/public`
- esbuild bundles backend to `dist/index.js`
- Static file serving for production builds
- Environment-based configuration (NODE_ENV)

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL
- Schema defined in `shared/schema.ts` for type sharing
- Migration support via drizzle-kit
- Currently using in-memory storage, but schema ready for database integration

## External Dependencies

### Third-Party Services

**OpenAI API:**
- Service: OpenAI GPT-5 for match predictions
- Purpose: Generate intelligent football match predictions with probabilities and insights
- Configuration: API key via environment variable `OPENAI_API_KEY`
- Integration: Custom wrapper in `server/openai.ts`

**Neon Database (Configured):**
- Service: Serverless PostgreSQL database
- Purpose: Persistent data storage (currently using in-memory for development)
- Configuration: Connection string via `DATABASE_URL` environment variable
- ORM: Drizzle ORM with PostgreSQL dialect

### Key Libraries

**UI Components:**
- Radix UI: Accessible component primitives (accordion, dialog, dropdown, select, etc.)
- shadcn/ui: Pre-styled Radix components following design system
- Lucide React: Icon library for consistent iconography

**Data Management:**
- TanStack Query: Server state management with caching and automatic refetching
- Drizzle ORM: Type-safe database queries and migrations
- Zod: Runtime schema validation (via drizzle-zod integration)

**Utilities:**
- date-fns: Date formatting and manipulation with Arabic locale support
- clsx + tailwind-merge: Conditional className composition
- class-variance-authority: Type-safe variant-based component styling

**Form Handling:**
- React Hook Form: Form state management
- @hookform/resolvers: Validation resolver integration

**Development Tools:**
- Replit-specific plugins for enhanced development experience
- Vite plugins for error handling and cartographer integration
- TypeScript with strict mode enabled

### Font Resources

**Google Fonts:**
- Inter: Primary font for readable data display
- Poppins: Accent font for headings and emphasis
- Loaded via CDN in HTML head with font-display=swap

### External Assets

**Team/League Logos:**
- CDN: SportMonks API (cdn.sportmonks.com)
- Purpose: Team logos, league badges, country flags
- Format: PNG images
- Note: Currently using placeholder URLs in seed data