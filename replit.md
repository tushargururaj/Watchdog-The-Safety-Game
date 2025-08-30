# Watchdog - The Community Safety Game

## Overview

Watchdog is a gamified community safety application that turns theft reporting into an engaging experience. Users can report incidents ("Woof"), validate other users' reports ("Sniff"), view safety maps ("Protect"), and compete on leaderboards. The application awards points and badges for community participation, creating incentives for active safety reporting and validation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA**: Built with React 18 using Vite as the build tool
- **UI Components**: Utilizes shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Node.js/Express**: RESTful API server with Express.js
- **TypeScript**: Full-stack TypeScript implementation
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL storage
- **Authentication**: Replit Auth integration with OpenID Connect

### Data Storage
- **Primary Database**: PostgreSQL with Neon serverless driver
- **Session Storage**: PostgreSQL table for session persistence
- **Schema Design**: 
  - Users table with gamification fields (kibblePoints, badges, stats)
  - Reports table for incident submissions
  - Validations table for peer review system
  - Badges and UserBadges tables for achievement system

### Game Mechanics
- **Point System**: Kibble Points awarded for reports (+10) and validations (+5)
- **Badge System**: Achievement unlocking based on activity milestones
- **Leaderboard**: Ranking system based on total points and activity
- **Validation System**: Peer review mechanism for report verification

### Authentication & Authorization
- **Replit Auth**: OAuth 2.0/OIDC integration for user authentication
- **Session-based**: Server-side sessions with PostgreSQL persistence
- **Middleware Protection**: Route-level authentication checks

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Replit Platform**: Development and hosting environment
- **Replit Auth**: Authentication service integration

### Frontend Libraries
- **UI Framework**: React with shadcn/ui component system
- **Styling**: Tailwind CSS with PostCSS processing
- **Data Fetching**: TanStack React Query for API state management
- **Form Validation**: React Hook Form with Zod schema validation
- **Routing**: Wouter for lightweight routing

### Backend Services
- **Database**: Drizzle ORM with PostgreSQL adapter
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **Development**: Vite with HMR and development middleware

### Planned Integrations
- **Google Cloud NLP**: For incident type classification (mentioned in requirements)
- **Mapbox**: For mapping and heatmap visualization (referenced in protect page)

### Development Tools
- **Build System**: Vite for frontend bundling and development
- **Database Migrations**: Drizzle Kit for schema management
- **TypeScript**: Full-stack type safety with shared schema definitions
- **Code Quality**: ESBuild for production builds