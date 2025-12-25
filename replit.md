# Overview

This is a domestic staff hiring platform that connects verified workers (maids, nannies, cooks) with clients seeking household help. The application features role-based access control with four user types: super_admin, admin, client, and worker. Key features include worker profile management, ID/background verification workflows, and video interview integration via Jitsi Meet.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript, built with Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens (CSS variables for theming)
- **Animations**: Framer Motion for page transitions

The frontend follows a pages-based structure with shared hooks for data fetching and reusable components. Path aliases are configured:
- `@/` → `client/src/`
- `@shared/` → `shared/`

## Backend Architecture
- **Framework**: Express.js running on Node.js
- **Authentication**: Passport.js with local strategy (username/password)
- **Session Management**: express-session with PostgreSQL session store (connect-pg-simple)
- **Password Security**: scrypt-based hashing with random salts

The server uses a storage abstraction layer (`storage.ts`) that wraps database operations, making it easier to swap implementations if needed.

## Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Migrations**: Generated to `./migrations` directory via `drizzle-kit push`

Key tables:
- `users` - Authentication and role management
- `workers` - Worker profiles with verification status
- `clients` - Client requirements and addresses  
- `video_access` - Video interview room permissions
- `system_logs` - Audit logging

## API Structure
- RESTful API endpoints defined in `shared/routes.ts` with Zod schemas for validation
- Centralized route definitions allow type-safe API consumption on the frontend
- Authentication required for most endpoints (checked via `req.isAuthenticated()`)

## Role-Based Access Control
Four user roles with different permissions:
- **super_admin**: Full system access, verification management, system logs
- **admin**: Worker/client management, video access control
- **client**: Browse workers, manage bookings, join interviews
- **worker**: Manage own profile, view interview schedule

# External Dependencies

## Database
- **PostgreSQL**: Primary data store, requires `DATABASE_URL` environment variable

## Video Conferencing
- **Jitsi Meet**: Embedded via iframe for video interviews (no API key required, uses public jit.si instance)

## Session Storage
- **connect-pg-simple**: PostgreSQL-backed session storage for scalable session management

## Build Tools
- **Vite**: Frontend bundling with HMR support
- **esbuild**: Server-side bundling for production builds
- **tsx**: TypeScript execution for development

## Replit-Specific
- `@replit/vite-plugin-runtime-error-modal`: Development error overlay
- `@replit/vite-plugin-cartographer`: Replit development tooling
- `@replit/vite-plugin-dev-banner`: Development environment indicator