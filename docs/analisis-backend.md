# Análisis del backend — Resumen ejecutivo

Fecha: 2026-02-02

## Resumen ejecutivo
- Framework: NestJS (Express). ORM: TypeORM + PostgreSQL. Cache/colas: Redis + Bull. WebSockets: Socket.IO.
- API con prefijo global `/api` y documentación Swagger en `/api/docs`.
- Módulos principales: Auth, Applications, Risk Engine, Countries, Bank Providers, Webhooks, Jobs, Cache, Events, Notifications.
- Infra: Docker (multi-stage), docker-compose (dev/prod), Kubernetes (manifests en `infrastructure/k8s/`), Makefile con comandos para dev, migraciones y despliegue.

## Endpoints principales (resumen)
- Applications
  - POST `/api/applications` — crear solicitud (controller: `apps/backend/src/modules/applications/infrastructure/controllers/applications.controller.ts`)
  - GET `/api/applications` — listar (filtros/paginación)
  - GET `/api/applications/:id` — detalle
  - PATCH `/api/applications/:id/status` — actualizar estado (roles ADMIN/ANALYST)
- Auth
  - POST `/api/auth/login` — autenticación / obtención JWT
  - GET `/api/auth/profile` — perfil del usuario
- Risk Engine
  - GET `/api/risk-engine/evaluate/:applicationId` — evaluar (controller: `apps/backend/src/modules/risk-engine/infrastructure/controllers/risk-engine.controller.ts`)
  - POST `/api/risk-engine/reevaluate/:applicationId` — reevaluar
  - POST `/api/risk-engine/simulate` — simular evaluación
- Countries, Bank Providers, Webhooks: rutas públicas/privadas para validaciones, integraciones bancarias y gestión de webhooks (ver `apps/backend/src/modules/*/infrastructure/controllers`).

## Persistencia y datos
- Base de datos: PostgreSQL via TypeORM.
  - Configs y datasource: `apps/backend/src/config/typeorm.config.ts`, `apps/backend/src/config/data-source.ts`.
  - Migraciones en `apps/backend/src/database/migrations/` (p. ej. `1700000000000-CreateApplications.ts`).
- Entidades clave:
  - `ApplicationTypeOrmEntity` (tabla `applications`): id UUID, country, personal data, requestedAmount, monthlyIncome, riskScore, riskLevel, riskFactors (jsonb), bankData (jsonb), status, timestamps.
  - `StatusHistoryTypeOrmEntity`: historial de cambios de estado.
- Repositorios: `application.typeorm-repository.ts` con métodos save/findById/findAll/delete/countByStatus.
- Caché: Redis usado para cache de resultados de riesgo y otras estrategias (`modules/cache/strategies/`).

## Autenticación y autorización
- JWT con Passport (`@nestjs/jwt`, `passport-jwt`). Tokens con expiración configurable (`JWT_SECRET`, `JWT_EXPIRES_IN`).
- Guards y decoradores: `JwtAuthGuard`, `CountryAccessGuard`, `RolesGuard`; decoradores `@Roles()`, `@Country()`, `@CurrentUser()`.
- Nota: implementación actual usa usuarios "mock" (hardcoded) para autenticación inicial — revisar para producción.

## Integraciones externas
- Redis: cache + Bull (colas). Config en `apps/backend/src/config/redis.config.ts`.
- Bull: colas para audit-log y notifications (`apps/backend/src/modules/jobs/`).
- Webhooks: registro, firma HMAC-SHA256 y dispatch (`apps/backend/src/modules/webhooks/`).
- Bank providers: adaptadores por país y factory (`apps/backend/src/modules/bank-providers/`).
- EventEmitter interno y Socket.IO para notificaciones en tiempo real (`apps/backend/src/modules/events/`).

## Infraestructura y despliegue
- Dockerfile backend: `infrastructure/docker/Dockerfile.backend` (multi-stage, healthcheck en `/api/health`).
- Docker Compose (prod/dev) en `infrastructure/docker/`.
- Kubernetes: manifests en `infrastructure/k8s/` (namespace, configmap, secrets, postgres statefulset, redis, backend deployment/service/hpa, ingress con cert-manager).
- Makefile con targets: `make dev`, `make docker-build`, `make docker-up`, `make k8s-deploy`, `make migrate`, `make test`, `make lint`.

## Deep-dive: Risk Engine (flujo y observaciones)
- Archivos relevantes:
  - Controller: `apps/backend/src/modules/risk-engine/infrastructure/controllers/risk-engine.controller.ts`
  - Servicio: `apps/backend/src/modules/risk-engine/application/services/risk-engine.service.ts`
  - Calculadores: `credit-history-calculator.ts`, `debt-calculator.ts`, `employment-calculator.ts`
  - Configs por país: `apps/backend/src/modules/risk-engine/application/config/`
  - Cache strategy: `apps/backend/src/modules/cache/strategies/risk-cache.strategy.ts`
- Flujo de evaluación:
  1. Controller recibe petición (JWT guard).
  2. `RiskEngineService.evaluateApplication(applicationId)`:
     - Comprueba cache; si existe devuelve cached.
     - Carga aplicación desde repo TypeORM.
     - Obtiene config por país.
     - Ejecuta calculadores en paralelo (debt, credit history, employment).
     - Calcula weighted score con pesos configurables, determina level y recommendation.
     - Actualiza la entidad `applications` (riskScore, riskLevel, riskFactors, status).
     - Cachea el resultado y emite evento `RiskEvaluated`.
     - Devuelve resultado.
- Observaciones:
  - `simulateCreditBureauLookup` en `CreditHistoryCalculator` es una simulación (hash determinista). Para producción, integrar un buró real o adaptador externo.
  - Algunos valores (p. ej. document verification score) están hardcoded.
  - Errores actuales pueden lanzar `Error` genérico; conviene usar excepciones NestJS (`NotFoundException`, etc.) para respuestas HTTP correctas.
  - Revisar TTL de cache e invalidación para evitar race conditions en reevaluaciones concurrentes.

## Recomendaciones priorizadas
1. Reemplazar la simulación del buró de crédito por un adaptador configurable / integración real (alto impacto, medio esfuerzo).
2. Sustituir errores genéricos por excepciones NestJS (`NotFoundException`, `BadRequestException`) y mejorar logging (alto impacto, bajo esfuerzo).
3. Añadir tests unitarios e integración para `RiskEngineService` y los calculadores (medio impacto, bajo esfuerzo).
4. Afinar TTL y política de invalidación del cache (medio impacto, bajo esfuerzo).
5. Asegurar que `JWT_SECRET` y credenciales DB/Redis estén en Kubernetes Secrets y no en repositorio (alto impacto, bajo esfuerzo).
6. Añadir observability (métricas Prometheus y tracing OpenTelemetry) para latencias y cache hits/misses (medio impacto, medio esfuerzo).
7. Mejorar validación DTOs con `class-validator` (bajo impacto, bajo esfuerzo).

## Siguientes pasos sugeridos
- Implementar tests unitarios para `risk-engine` y cada calculador.
- Priorizar integración de buró y verificación documental (POC).
- PR rápido: convertir errores genéricos en excepciones NestJS (puedo hacerlo si me indicas).
- Añadir healthchecks dependientes de DB/Redis y revisar readiness/liveness en k8s manifests.

--- 
Si quieres, puedo crear PRs con cambios concretos (indica el primer cambio) o generar tests/POC para el buró de crédito.

