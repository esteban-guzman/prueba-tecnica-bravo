# Loan Application System

A multinational credit application management system built with NestJS, TypeORM, Redis, and Next.js. This system supports credit applications across multiple countries (Spain, Mexico, Portugal) with intelligent risk evaluation and real-time status tracking.

## Architecture

This is a **modular monolith** architecture - organized by business domains but deployed as a single application.

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (Next.js)                       │
│                    React + TypeScript + Tailwind                 │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Backend (NestJS Monolith)                   │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│  │ Applications │ │  Risk Engine │ │  Countries   │            │
│  │    Module    │ │    Module    │ │    Module    │            │
│  └──────────────┘ └──────────────┘ └──────────────┘            │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│  │    Bank      │ │Notifications │ │     Auth     │            │
│  │  Providers   │ │    Module    │ │    Module    │            │
│  └──────────────┘ └──────────────┘ └──────────────┘            │
│                                                                  │
│              EventEmitter2 (Internal Event Bus)                  │
└─────────────────────────────────────────────────────────────────┘
                    │                           │
                    ▼                           ▼
            ┌──────────────┐            ┌──────────────┐
            │  PostgreSQL  │            │    Redis     │
            │   (Data)     │            │   (Cache)    │
            └──────────────┘            └──────────────┘
```

## Features

- **Multi-Country Support**: Spain (ES), Mexico (MX), Portugal (PT)
- **Document Validation**: Country-specific document validation (DNI, CURP, NIF)
- **Risk Evaluation**: Configurable risk engine with weighted scoring
- **Real-Time Updates**: WebSocket integration for live status updates
- **Cache Strategy**: Redis-based caching with smart invalidation
- **Event-Driven**: Internal event system for loose coupling
- **API Documentation**: Swagger/OpenAPI documentation

## Tech Stack

### Backend
- NestJS 10
- TypeORM (PostgreSQL)
- Redis (Cache + BullMQ)
- Socket.io (WebSockets)
- Passport JWT (Authentication)

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- React Query
- Socket.io Client

### Infrastructure
- Docker & Docker Compose
- Kubernetes manifests
- PostgreSQL 15
- Redis 7

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 15 (or use Docker)
- Redis 7 (or use Docker)

### Quick Start

1. **Clone and install dependencies**
```bash
git clone <repository>
cd loan-application-system
make install
```

2. **Create environment files**
```bash
# Backend environment
cp apps/backend/.env.example apps/backend/.env

# Frontend environment
cp apps/frontend/.env.example apps/frontend/.env
```

   **Note**: Review and update the `.env` files with your specific configuration values if needed.

3. **Start infrastructure (PostgreSQL, Redis)**
```bash
make dev-infra
```

4. **Run database migrations**
```bash
make migrate
```

5. **Start development servers**
```bash
# In separate terminals:
make dev-backend    # Backend on :3001
make dev-frontend   # Frontend on :3000
```

6. **Access the application**
- Frontend: http://localhost:3000
- API: http://localhost:3001/api
- Swagger Docs: http://localhost:3001/api/docs
- Adminer (DB): http://localhost:8080
- Redis Commander: http://localhost:8081

### Demo Credentials

```
Email: admin@example.com
Password: admin123
```

## Project Structure

```
loan-application-system/
├── apps/
│   ├── backend/                 # NestJS API
│   │   └── src/
│   │       ├── config/          # Configuration files
│   │       ├── common/          # Shared utilities
│   │       ├── database/        # Migrations
│   │       └── modules/         # Business modules
│   │           ├── credits/
│   │           ├── risk-engine/
│   │           ├── countries/
│   │           ├── bank-providers/
│   │           ├── cache/
│   │           ├── notifications/
│   │           ├── jobs/
│   │           ├── events/
│   │           ├── webhooks/
│   │           └── auth/
│   │
│   └── frontend/               # Next.js App
│       └── src/
│           ├── app/            # Pages (App Router)
│           ├── components/     # React components
│           ├── lib/            # Utilities
│           ├── hooks/          # Custom hooks
│           └── types/          # TypeScript types
│
├── infrastructure/
│   ├── docker/                 # Docker configuration
│   └── k8s/                    # Kubernetes manifests
│
├── Makefile                    # Common commands
└── README.md
```

## API Endpoints

### Applications
- `POST /api/applications` - Create application
- `GET /api/applications` - List applications (with filters)
- `GET /api/applications/:id` - Get application details
- `PATCH /api/applications/:id/status` - Update status
- `GET /api/applications/stats` - Get statistics

### Risk Engine
- `GET /api/risk-engine/evaluate/:id` - Evaluate risk
- `POST /api/risk-engine/simulate` - Simulate risk score

### Countries
- `GET /api/countries` - List supported countries
- `GET /api/countries/validate` - Validate document/phone/amount

### Auth
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get current user

## Configuration

### Environment Variables

The project requires two `.env` files:

#### Backend (`apps/backend/.env`)

Copy from `apps/backend/.env.example`:
```bash
cp apps/backend/.env.example apps/backend/.env
```

Example configuration:
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=loan_db
NODE_ENV=development
```

#### Frontend (`apps/frontend/.env`)

Copy from `apps/frontend/.env.example`:
```bash
cp apps/frontend/.env.example apps/frontend/.env
```

Example configuration:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SENTRY_DSN=
NEXT_PUBLIC_ANALYTICS_ID=
NEXT_PUBLIC_ENV=development
```

**Note**: The `.env` files are gitignored. Always use the `.env.example` files as templates.

## Deployment

### Docker Compose (Production)

```bash
make docker-build
make docker-up
```

### Kubernetes

```bash
# Deploy all resources
make k8s-deploy

# Check status
make k8s-status

# Delete deployment
make k8s-delete
```

## Risk Evaluation

The risk engine evaluates applications based on:

| Factor | Weight (ES) | Weight (MX) |
|--------|-------------|-------------|
| Debt-to-Income | 35% | 30% |
| Credit History | 25% | 30% |
| Employment | 20% | 20% |
| Requested Amount | 10% | 10% |
| Document Verification | 10% | 10% |

Risk Levels:
- **LOW** (Score >= 700): Auto-approve recommended
- **MEDIUM** (Score >= 550): Manual review
- **HIGH** (Score < 550): Additional verification required

## License

MIT
