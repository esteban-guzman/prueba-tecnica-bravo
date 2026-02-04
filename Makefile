.PHONY: help install dev start stop build test lint clean migrate docker-dev docker-up docker-down k8s-deploy k8s-delete

# Default target
help:
	@echo "Loan Application System - Available Commands"
	@echo ""
	@echo "Development:"
	@echo "  make install        Install all dependencies"
	@echo "  make dev            Start development environment (infra + apps)"
	@echo "  make dev-infra      Start infrastructure only (postgres, redis)"
	@echo "  make dev-backend    Start backend in dev mode"
	@echo "  make dev-frontend   Start frontend in dev mode"
	@echo ""
	@echo "Database:"
	@echo "  make migrate        Run database migrations"
	@echo "  make migrate-gen    Generate new migration"
	@echo "  make migrate-revert Revert last migration"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-build   Build Docker images"
	@echo "  make docker-up      Start all containers"
	@echo "  make docker-down    Stop all containers"
	@echo ""
	@echo "Kubernetes:"
	@echo "  make k8s-deploy     Deploy to Kubernetes"
	@echo "  make k8s-delete     Delete from Kubernetes"
	@echo ""
	@echo "Testing:"
	@echo "  make test           Run all tests"
	@echo "  make test-backend   Run backend tests"
	@echo "  make lint           Run linters"
	@echo ""
	@echo "Other:"
	@echo "  make clean          Clean build artifacts"
	@echo "  make logs           Show container logs"

# =============================================================================
# Development
# =============================================================================

install:
	cd apps/backend && npm install
	cd apps/frontend && npm install

dev: dev-infra
	@echo "Starting development servers..."
	@(cd apps/backend && npm run start:dev &)
	@(cd apps/frontend && npm run dev &)
	@echo "Backend: http://localhost:3001"
	@echo "Frontend: http://localhost:3000"
	@echo "Swagger: http://localhost:3001/api/docs"

dev-infra:
	docker-compose -f infrastructure/docker/docker-compose.dev.yml up -d
	@echo "Waiting for services to be ready..."
	@sleep 5
	@echo "Infrastructure ready!"
	@echo "PostgreSQL: localhost:5432"
	@echo "Redis: localhost:6379"
	@echo "Adminer: http://localhost:8080"
	@echo "Redis Commander: http://localhost:8081"

dev-backend:
	cd apps/backend && npm run start:dev

dev-frontend:
	cd apps/frontend && npm run dev

stop:
	docker-compose -f infrastructure/docker/docker-compose.dev.yml down
	@pkill -f "nest start" || true
	@pkill -f "next dev" || true

# =============================================================================
# Database
# =============================================================================

migrate:
	cd apps/backend && npm run migration:run

migrate-gen:
	@read -p "Enter migration name: " name; \
	cd apps/backend && npm run migration:generate -- src/database/migrations/$$name

migrate-revert:
	cd apps/backend && npm run migration:revert

seed-run:
	cd apps/backend && npm run seed:run
# =============================================================================
# Docker
# =============================================================================

docker-build:
	docker-compose -f infrastructure/docker/docker-compose.yml build

docker-up:
	docker-compose -f infrastructure/docker/docker-compose.yml up -d
	@echo "Services started!"
	@echo "Frontend: http://localhost:3000"
	@echo "Backend API: http://localhost:3001"
	@echo "Swagger Docs: http://localhost:3001/api/docs"

docker-down:
	docker-compose -f infrastructure/docker/docker-compose.yml down

docker-logs:
	docker-compose -f infrastructure/docker/docker-compose.yml logs -f

# =============================================================================
# Kubernetes
# =============================================================================

k8s-deploy:
	kubectl apply -f infrastructure/k8s/namespace.yaml
	kubectl apply -f infrastructure/k8s/configmap.yaml
	kubectl apply -f infrastructure/k8s/secrets.yaml
	kubectl apply -f infrastructure/k8s/postgres/
	kubectl apply -f infrastructure/k8s/redis/
	@echo "Waiting for databases to be ready..."
	kubectl wait --for=condition=ready pod -l app=postgres -n loan-system --timeout=120s
	kubectl wait --for=condition=ready pod -l app=redis -n loan-system --timeout=120s
	kubectl apply -f infrastructure/k8s/backend/
	kubectl apply -f infrastructure/k8s/frontend/
	kubectl apply -f infrastructure/k8s/ingress.yaml
	@echo "Deployment complete!"

k8s-delete:
	kubectl delete -f infrastructure/k8s/ingress.yaml --ignore-not-found
	kubectl delete -f infrastructure/k8s/frontend/ --ignore-not-found
	kubectl delete -f infrastructure/k8s/backend/ --ignore-not-found
	kubectl delete -f infrastructure/k8s/redis/ --ignore-not-found
	kubectl delete -f infrastructure/k8s/postgres/ --ignore-not-found
	kubectl delete -f infrastructure/k8s/secrets.yaml --ignore-not-found
	kubectl delete -f infrastructure/k8s/configmap.yaml --ignore-not-found
	kubectl delete -f infrastructure/k8s/namespace.yaml --ignore-not-found

k8s-status:
	kubectl get all -n loan-system

# =============================================================================
# Testing
# =============================================================================

test: test-backend

test-backend:
	cd apps/backend && npm run test

test-e2e:
	cd apps/backend && npm run test:e2e

lint:
	cd apps/backend && npm run lint
	cd apps/frontend && npm run lint

# =============================================================================
# Utilities
# =============================================================================

clean:
	rm -rf apps/backend/dist
	rm -rf apps/backend/node_modules
	rm -rf apps/frontend/.next
	rm -rf apps/frontend/node_modules

logs:
	docker-compose -f infrastructure/docker/docker-compose.dev.yml logs -f
