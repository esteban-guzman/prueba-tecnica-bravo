# Documentación de Flujos del Proyecto

Este documento explica cómo funcionan los sistemas principales del proyecto: Webhooks, Cache, Cola de Mensajes y el flujo completo de creación y aprobación de créditos.

---

## 1. Sistema de Webhooks

### Ubicación
- **Módulo**: `apps/backend/src/modules/webhooks/`
- **Servicio**: `apps/backend/src/modules/webhooks/application/services/webhooks.service.ts`
- **Controller**: `apps/backend/src/modules/webhooks/infrastructure/controllers/webhooks.controller.ts`

### Componentes

#### WebhooksService
Servicio principal que gestiona el registro, almacenamiento y envío de webhooks.

**Funcionalidades principales**:
- `registerWebhook(id, config)`: Registra un nuevo webhook con su configuración
- `removeWebhook(id)`: Elimina un webhook registrado
- `getWebhooks()`: Obtiene la lista de todos los webhooks registrados
- `dispatch(event, data)`: Envía un evento a todos los webhooks suscritos

#### WebhooksController
Endpoints REST para gestionar webhooks:

- `GET /api/webhooks`: Lista todos los webhooks registrados (requiere rol ADMIN)
- `POST /api/webhooks`: Registra un nuevo webhook (requiere rol ADMIN)
- `DELETE /api/webhooks/:id`: Elimina un webhook (requiere rol ADMIN)
- `GET /api/webhooks/events`: Lista los eventos disponibles

### Funcionamiento

#### Registro de Webhooks
Los webhooks se registran manualmente mediante una petición POST:

```json
POST /api/webhooks
{
  "url": "https://example.com/webhook",
  "secret": "mi-secreto-compartido",
  "events": ["application.created", "application.approved"]
}
```

Cada webhook tiene:
- **URL**: Endpoint donde se enviará el evento
- **Secret**: Clave secreta para firmar los payloads (HMAC-SHA256)
- **Events**: Array de eventos a los que se suscribe (o `["*"]` para todos)

#### Envío de Webhooks
Cuando se llama a `WebhooksService.dispatch(event, data)`:

1. Se crea un payload con el evento, timestamp y datos
2. Se buscan todos los webhooks suscritos al evento (o suscritos a `*`)
3. Para cada webhook:
   - Se genera una firma HMAC-SHA256 usando el secret
   - Se envía una petición HTTP POST al URL del webhook
   - Se incluye la firma en el header o payload

**Estructura del payload**:
```typescript
{
  event: string;           // Nombre del evento
  timestamp: string;       // ISO timestamp
  data: any;              // Datos del evento
  signature?: string;      // Firma HMAC-SHA256
}
```

#### Eventos Disponibles
- `application.created`: Se crea una nueva solicitud de crédito
- `application.approved`: Se aprueba una solicitud
- `application.rejected`: Se rechaza una solicitud
- `application.status_changed`: Cambia el estado de una solicitud
- `risk.evaluated`: Se completa una evaluación de riesgo
- `*`: Suscribirse a todos los eventos

### Estado Actual

**⚠️ Importante**: El servicio de webhooks existe y funciona correctamente, pero **NO está siendo llamado automáticamente** desde los listeners de eventos de dominio. 

Para que los webhooks se disparen automáticamente, sería necesario:
1. Crear listeners que escuchen los eventos de dominio (`CreditCreated`, `StatusChanged`, etc.)
2. En esos listeners, llamar a `WebhooksService.dispatch()` con el evento correspondiente

**Ejemplo de integración necesaria**:
```typescript
@OnEvent('CreditCreated')
async handleApplicationCreated(event: ApplicationCreatedEvent) {
  await this.webhooksService.dispatch('application.created', {
    creditId: event.creditId,
    country: event.country,
    requestedAmount: event.requestedAmount,
    // ...
  });
}
```

---

## 2. Sistema de Cache (Redis)

### Ubicación
- **Módulo**: `apps/backend/src/modules/cache/`
- **Servicio base**: `apps/backend/src/modules/cache/services/cache.service.ts`
- **Estrategias**: 
  - `apps/backend/src/modules/cache/strategies/application-cache.strategy.ts`
  - `apps/backend/src/modules/cache/strategies/risk-cache.strategy.ts`

### Componentes

#### CacheService
Servicio base que envuelve Redis y proporciona operaciones básicas:

- `get<T>(key)`: Obtiene un valor del cache
- `set(key, value, ttlSeconds)`: Guarda un valor con TTL
- `invalidate(keyOrPattern)`: Invalida una o varias claves (soporta patrones con `*`)
- `remember<T>(key, ttl, factory)`: Obtiene del cache o ejecuta factory y cachea el resultado
- `mget<T>(keys)`: Obtiene múltiples valores
- `mset(entries)`: Guarda múltiples valores

#### ApplicationCacheStrategy
Estrategia específica para cachear datos relacionados con créditos:

**Claves y TTLs**:
- `app:{id}`: Crédito individual (TTL: 10 minutos)
- `app:list:{country}:{status}:{page}:{limit}`: Listas paginadas (TTL: 5 minutos)
- `app:status:{country}`: Estadísticas por país (TTL: 15 minutos)

**Métodos principales**:
- `cacheApplication(credit)`: Cachea un crédito individual
- `getApplication(id)`: Obtiene un crédito del cache
- `cacheApplicationList(filters, data)`: Cachea una lista paginada
- `getApplicationList(filters)`: Obtiene una lista del cache
- `cacheStats(country, stats)`: Cachea estadísticas
- `invalidateApplicationLists(country)`: Invalida todas las listas de un país

#### RiskCacheStrategy
Estrategia para cachear datos de evaluación de riesgo:

**Claves y TTLs**:
- `risk:config:{country}`: Configuración de riesgo por país (TTL: 1 hora)
- `risk:result:{creditId}`: Resultado de evaluación (TTL: 30 minutos)

**Métodos principales**:
- `cacheConfig(country, config)`: Cachea configuración de riesgo
- `getConfig(country)`: Obtiene configuración del cache
- `cacheResult(creditId, result)`: Cachea resultado de evaluación
- `getResult(creditId)`: Obtiene resultado del cache

### TTLs (Time To Live)

| Tipo de dato | TTL | Razón |
|--------------|-----|-------|
| Crédito individual | 10 minutos | Balance entre frescura y rendimiento |
| Listas de créditos | 5 minutos | Datos que cambian frecuentemente |
| Estadísticas | 15 minutos | Datos agregados que cambian menos |
| Configuración de riesgo | 1 hora | Configuraciones que raramente cambian |
| Resultado de evaluación | 30 minutos | Resultados que pueden necesitar re-evaluación |

### Invalidación

El cache se invalida automáticamente en los siguientes casos:

1. **Al crear un crédito**: Se invalida la lista de créditos del país
2. **Al actualizar un crédito**: Se invalida el crédito individual y las listas relacionadas
3. **Al cambiar el estado**: Se invalida el crédito y las estadísticas del país
4. **Al re-evaluar riesgo**: Se invalida el resultado de evaluación específico

**Patrones de invalidación**:
- `app:list:{country}:*`: Todas las listas de un país
- `app:list:all:*`: Lista global
- `app:status:*`: Todas las estadísticas

---

## 3. Cola de Mensajes (Bull/Redis)

### Ubicación
- **Módulo**: `apps/backend/src/modules/jobs/`
- **Producer**: `apps/backend/src/modules/jobs/producers/job.producer.ts`
- **Processors**: 
  - `apps/backend/src/modules/jobs/processors/notification.processor.ts`
  - `apps/backend/src/modules/jobs/processors/audit-log.processor.ts`

### Componentes

#### JobProducer
Servicio que produce trabajos a las colas:

**Métodos principales**:
- `addNotification(data)`: Añade un trabajo de notificación
- `addBatchNotifications(notifications)`: Añade múltiples notificaciones
- `addDelayedNotification(data, delayMs)`: Añade notificación con retraso
- `addAuditLog(data)`: Añade un log de auditoría
- `getQueueStats()`: Obtiene estadísticas de las colas

#### NotificationProcessor
Procesa trabajos de notificación de forma asíncrona:

**Procesos**:
- `send`: Envía una notificación individual
- `batch`: Procesa múltiples notificaciones en paralelo

**Configuración**:
- **Intentos**: 5 intentos con backoff exponencial
- **Retraso inicial**: 2000ms
- **Retención**: Mantiene últimos 50 completados, 20 fallidos

#### AuditLogProcessor
Procesa logs de auditoría:

**Procesos**:
- `log`: Registra un evento de auditoría

**Configuración**:
- **Intentos**: 3 intentos con backoff exponencial
- **Retraso inicial**: 1000ms
- **Retención**: Mantiene últimos 100 completados, 50 fallidos

### Colas Disponibles

#### Cola `notifications`
- **Propósito**: Envío asíncrono de notificaciones (email, SMS, etc.)
- **Uso**: Evita bloquear las operaciones principales mientras se envían notificaciones
- **Ejemplo**: Cuando se aprueba un crédito, la notificación al usuario se procesa en esta cola

#### Cola `audit-log`
- **Propósito**: Registro de eventos de auditoría
- **Uso**: Permite registrar acciones sin afectar el rendimiento de las operaciones principales
- **Ejemplo**: Registro de cambios de estado, aprobaciones, rechazos

### Flujo de Trabajo

```mermaid
sequenceDiagram
    participant UC as Use Case
    participant JP as JobProducer
    participant Queue as Bull Queue
    participant Processor as NotificationProcessor
    participant NS as NotificationService

    UC->>JP: addNotification(data)
    JP->>Queue: Enqueue job
    Queue-->>UC: Job added (async)
    
    Queue->>Processor: Process job
    Processor->>NS: send(type, data)
    NS-->>Processor: Success/Failure
    Processor->>Queue: Mark complete/failed
```

### Ventajas

1. **No bloqueante**: Las operaciones principales no esperan el envío de notificaciones
2. **Resiliente**: Reintentos automáticos en caso de fallo
3. **Escalable**: Múltiples workers pueden procesar trabajos en paralelo
4. **Monitoreable**: Estadísticas de colas disponibles via `getQueueStats()`

---

## 4. Flujo Completo de Creación y Aprobación de Crédito

### 4.1 Creación de Crédito

#### Archivos Clave
- **Controller**: `apps/backend/src/modules/credits/infrastructure/controllers/create-credit.controller.ts`
- **Use Case**: `apps/backend/src/modules/credits/application/use-cases/create-credit.usecase.ts`
- **Entity**: `apps/backend/src/modules/credits/domain/entities/credit.entity.ts`
- **Listener**: `apps/backend/src/modules/credits/infrastructure/listeners/credit-events.listener.ts`

#### Flujo Paso a Paso

```mermaid
sequenceDiagram
    participant Client
    participant Controller as CreateCreditController
    participant UC as CreateCreditUseCase
    participant Repo as CreditRepository
    participant Cache as ApplicationCacheStrategy
    participant EE as EventEmitter
    participant WSListener as CreditEventsListener
    participant WSGateway as EventsGateway
    participant RiskListener as RiskEngineListener
    participant RiskEngine as RiskEngineService

    Client->>Controller: POST /api/credits
    Controller->>UC: execute(dto)
    
    UC->>Repo: findByDocumentNumber()
    Repo-->>UC: null (no existe)
    
    UC->>UC: Create DocumentNumber VO
    UC->>UC: Create Money VOs
    UC->>UC: Credit.create()
    Note over UC: Status: PENDING<br/>Event: CreditCreated
    
    UC->>Repo: save(credit)
    Repo->>Repo: Save to PostgreSQL
    
    UC->>Cache: cacheApplication(response)
    Cache->>Cache: Redis SET app:{id}
    
    UC->>EE: emit('CreditCreated', event)
    
    UC->>Cache: invalidateApplicationLists(country)
    
    UC-->>Controller: CreditResponseDto
    Controller-->>Client: 201 Created
    
    par Event Handlers
        EE->>WSListener: OnEvent('CreditCreated')
        WSListener->>WSGateway: emitToCountry('credit:created')
        WSGateway->>WSGateway: Broadcast to country:{country} room
    and
        EE->>RiskListener: OnEvent('CreditCreated')
        RiskListener->>RiskListener: Wait 100ms
        RiskListener->>RiskEngine: evaluateApplication(id)
    end
```

#### Detalles de Implementación

1. **Validación inicial**:
   - Verifica que no exista un crédito con el mismo `documentNumber` y `country`
   - Lanza `BadRequestException` si ya existe

2. **Creación de Value Objects**:
   - `DocumentNumber.fromCountry()`: Valida formato según país
   - `Money.fromCountry()`: Convierte monto según moneda del país
   - `Money.incomeFromCountry()`: Valida ingreso mensual

3. **Creación de entidad**:
   - `Credit.create()`: Factory method que crea un nuevo crédito
   - Estado inicial: `PENDING`
   - Genera evento de dominio: `ApplicationCreatedEvent`

4. **Persistencia**:
   - Guarda en PostgreSQL via TypeORM
   - El repositorio convierte la entidad de dominio a entidad TypeORM

5. **Cache**:
   - Cachea el crédito individual con TTL de 10 minutos
   - Invalida todas las listas del país para forzar refresco

6. **Eventos**:
   - Publica `CreditCreated` via EventEmitter
   - Los listeners se ejecutan de forma asíncrona

### 4.2 Evaluación de Riesgo

#### Archivos Clave
- **Service**: `apps/backend/src/modules/risk-engine/application/services/risk-engine.service.ts`
- **Listener**: `apps/backend/src/modules/risk-engine/infrastructure/listeners/application-created.listener.ts`
- **Cache Strategy**: `apps/backend/src/modules/cache/strategies/risk-cache.strategy.ts`

#### Flujo Paso a Paso

```mermaid
sequenceDiagram
    participant Listener as RiskEngineListener
    participant RiskEngine as RiskEngineService
    participant RiskCache as RiskCacheStrategy
    participant Repo as CreditRepository
    participant Calculators as Risk Calculators
    participant EventEmitter as EventEmitter2

    Listener->>RiskEngine: evaluateApplication(id)
    
    RiskEngine->>RiskCache: getResult(id)
    alt Cache Hit
        RiskCache-->>RiskEngine: Cached result
        RiskEngine-->>Listener: Return cached
    else Cache Miss
        RiskEngine->>Repo: findOne({ id })
        Repo-->>RiskEngine: Credit entity
        
        RiskEngine->>RiskEngine: getConfigForCountry(country)
        
        par Parallel Calculations
            RiskEngine->>Calculators: calculateDebtScore()
            RiskEngine->>Calculators: calculateCreditScore()
            RiskEngine->>Calculators: calculateEmploymentScore()
        end
        
        RiskEngine->>RiskEngine: calculateAmountScore()
        RiskEngine->>RiskEngine: calculateDocumentScore()
        
        RiskEngine->>RiskEngine: Calculate weighted score
        RiskEngine->>RiskEngine: Determine risk level
        
        RiskEngine->>Repo: update(riskScore, riskLevel, riskFactors)
        RiskEngine->>RiskCache: cacheResult(id, result)
        RiskEngine->>EventEmitter: emit('RiskEvaluated', event)
        
        RiskEngine-->>Listener: RiskEvaluationResult
    end
```

#### Factores de Evaluación

1. **Debt-to-Income Ratio** (Ratio deuda/ingreso)
   - Calcula el ratio entre el monto solicitado y el ingreso mensual
   - Score más alto = menor ratio (menos riesgo)

2. **Credit History** (Historial crediticio)
   - Simulado mediante hash determinista del documento
   - En producción debería integrarse con un buró de crédito real

3. **Employment Stability** (Estabilidad laboral)
   - Evalúa tipo de empleo y meses de antigüedad
   - Empleo fijo y mayor antigüedad = mejor score

4. **Requested Amount** (Monto solicitado)
   - Compara el monto con el ingreso mensual
   - Montos conservadores = mejor score

5. **Document Verification** (Verificación documental)
   - Actualmente hardcodeado a 85
   - En producción debería integrarse con servicio de verificación

#### Score Ponderado

El score final se calcula con pesos configurables por país:

```typescript
weightedScore = 
  debtScore * weights.debtToIncome +
  creditScore * weights.creditHistory +
  employmentScore * weights.employment +
  amountScore * weights.requestedAmount +
  docScore * weights.documentVerification
```

#### Niveles de Riesgo

- **LOW**: Score >= threshold.lowRisk → Puede aprobarse automáticamente
- **MEDIUM**: Entre thresholds → Requiere revisión manual
- **HIGH**: Score < threshold.mediumRisk → Requiere revisión adicional

**⚠️ Nota**: Actualmente `RiskEngineService` actualiza directamente la base de datos. Idealmente debería usar `SetRiskEvaluationUseCase` para mantener la separación de responsabilidades.

### 4.3 Aprobación de Crédito

#### Archivos Clave
- **Controller**: `apps/backend/src/modules/credits/infrastructure/controllers/update-credit-status.controller.ts`
- **Use Case**: `apps/backend/src/modules/credits/application/use-cases/update-credit-status.usecase.ts`
- **Listener**: `apps/backend/src/modules/notifications/infrastructure/listeners/application-approved.listener.ts`

#### Flujo Paso a Paso

```mermaid
sequenceDiagram
    participant Client
    participant Controller as UpdateStatusController
    participant UC as UpdateCreditStatusUseCase
    participant Repo as CreditRepository
    participant Credit as Credit Entity
    participant Cache as ApplicationCacheStrategy
    participant EE as EventEmitter
    participant WSListener as CreditEventsListener
    participant WSGateway as EventsGateway
    participant ApprovedListener as ApplicationApprovedListener
    participant NS as NotificationService
    participant JobProducer as JobProducer
    participant Queue as Bull Queue

    Client->>Controller: PATCH /api/credits/:id/status<br/>{ status: 'APPROVED' }
    Controller->>UC: execute(id, dto)
    
    UC->>Repo: findById(id)
    Repo-->>UC: Credit entity
    
    UC->>Credit: approve()
    Note over Credit: Status: APPROVED<br/>processedAt: now()<br/>Events: StatusChanged,<br/>ApplicationApproved
    
    UC->>Repo: save(credit)
    Repo->>Repo: Update PostgreSQL
    
    UC->>Cache: cacheApplication(response)
    UC->>EE: emit('StatusChanged', event)
    UC->>EE: emit('ApplicationApproved', event)
    UC->>Cache: invalidateApplicationLists(country)
    
    UC-->>Controller: CreditResponseDto
    Controller-->>Client: 200 OK
    
    par Event Handlers
        EE->>WSListener: OnEvent('StatusChanged')
        WSListener->>WSGateway: emitToApplication('credit:status-changed')
        WSGateway->>WSGateway: Broadcast to application:{id} room
    and
        EE->>ApprovedListener: OnEvent('ApplicationApproved')
        ApprovedListener->>Repo: findOne({ id })
        Repo-->>ApprovedListener: Full credit data
        ApprovedListener->>NS: notifyApplicationApproved(email, id, amount)
        NS->>JobProducer: addNotification()
        JobProducer->>Queue: Enqueue notification job
        Queue->>Queue: Process async (5 retries)
    end
```

#### Validaciones de Aprobación

El método `credit.approve()` valida que:

1. El crédito esté en estado `RISK_EVALUATION` o `ADDITIONAL_REVIEW`
2. Tenga un `riskScore` asignado
3. El `riskLevel` NO sea `HIGH`

Si alguna validación falla, lanza un error.

#### Eventos Generados

1. **StatusChangedEvent**:
   - `previousStatus`: Estado anterior
   - `newStatus`: `APPROVED`
   - Escuchado por `CreditEventsListener` → Emite WebSocket

2. **ApplicationApprovedEvent**:
   - `creditId`: ID del crédito
   - `country`: País
   - `approvedAmount`: Monto aprobado
   - `riskScore`: Score de riesgo
   - `riskLevel`: Nivel de riesgo
   - Escuchado por `ApplicationApprovedListener` → Envía notificación

#### Notificación al Usuario

Cuando se aprueba un crédito:

1. `ApplicationApprovedListener` escucha el evento
2. Carga los datos completos del crédito
3. Llama a `NotificationService.notifyApplicationApproved()`
4. El servicio crea un trabajo en la cola Bull
5. `NotificationProcessor` procesa el trabajo de forma asíncrona
6. Se envía la notificación (email/SMS) al usuario

---

## 5. Diagrama de Arquitectura General

```mermaid
graph TB
    subgraph "Frontend"
        FE[Next.js Frontend]
        WSClient[WebSocket Client]
    end
    
    subgraph "Backend API"
        Controller[Controllers]
        UC[Use Cases]
        Entity[Domain Entities]
    end
    
    subgraph "Event System"
        EE[EventEmitter2]
        Listeners[Event Listeners]
    end
    
    subgraph "Infrastructure"
        DB[(PostgreSQL)]
        Redis[(Redis)]
        Bull[Bull Queues]
    end
    
    subgraph "External Services"
        Webhooks[Webhook URLs]
        Notifications[Notification Service]
    end
    
    FE-->|HTTP REST| Controller
    WSClient-->|WebSocket| WSGateway[Events Gateway]
    
    Controller-->UC
    UC-->Entity
    UC-->Repo[Repository]
    UC-->Cache[Cache Service]
    
    Entity-->|Domain Events| EE
    EE-->Listeners
    
    Listeners-->WSGateway
    Listeners-->Webhooks
    Listeners-->JobProducer[Job Producer]
    
    Repo-->DB
    Cache-->Redis
    JobProducer-->Bull
    Bull-->Notifications
    
    WSGateway-->|Real-time| WSClient
    
    style Entity fill:#e1f5ff
    style EE fill:#fff4e1
    style Redis fill:#ffcccc
    style Bull fill:#ffcccc
```

---

## 6. Diagrama de Eventos

```mermaid
graph LR
    subgraph "Domain Events"
        AC[CreditCreated]
        SC[StatusChanged]
        AA[ApplicationApproved]
        RE[RiskEvaluated]
    end
    
    subgraph "Listeners"
        CEL[CreditEventsListener]
        REL[RiskEngineListener]
        AAL[ApplicationApprovedListener]
        REL2[RiskEvaluatedListener]
    end
    
    subgraph "Actions"
        WS[WebSocket Emit]
        RE2[Risk Evaluation]
        NOT[Send Notification]
        WH[Webhook Dispatch]
    end
    
    AC-->CEL
    AC-->REL
    
    SC-->CEL
    
    AA-->AAL
    
    RE-->REL2
    
    CEL-->WS
    REL-->RE2
    AAL-->NOT
    
    REL2-.->|Not implemented| WH
    
    style WH fill:#ffcccc,stroke-dasharray: 5 5
```

---

## 7. Resumen de Flujos

### Flujo Completo: Crear → Evaluar → Aprobar

```mermaid
stateDiagram-v2
    [*] --> PENDING: POST /api/credits
    
    PENDING --> RISK_EVALUATION: RiskEngineListener<br/>triggers evaluation
    
    RISK_EVALUATION --> RISK_EVALUATION: RiskEngineService<br/>calculates scores
    
    RISK_EVALUATION --> ADDITIONAL_REVIEW: Risk Level = HIGH
    
    RISK_EVALUATION --> APPROVED: Manual approval<br/>(PATCH /status)
    ADDITIONAL_REVIEW --> APPROVED: Manual approval<br/>(PATCH /status)
    
    APPROVED --> DISBURSED: Mark as disbursed
    
    PENDING --> REJECTED: Manual rejection
    RISK_EVALUATION --> REJECTED: Manual rejection
    ADDITIONAL_REVIEW --> REJECTED: Manual rejection
    
    PENDING --> CANCELLED: Manual cancellation
    RISK_EVALUATION --> CANCELLED: Manual cancellation
    
    APPROVED --> [*]
    REJECTED --> [*]
    CANCELLED --> [*]
    DISBURSED --> [*]
```

---

## 8. Referencias de Archivos

### Webhooks
- `apps/backend/src/modules/webhooks/application/services/webhooks.service.ts`
- `apps/backend/src/modules/webhooks/infrastructure/controllers/webhooks.controller.ts`
- `apps/backend/src/modules/webhooks/webhooks.module.ts`

### Cache
- `apps/backend/src/modules/cache/services/cache.service.ts`
- `apps/backend/src/modules/cache/strategies/application-cache.strategy.ts`
- `apps/backend/src/modules/cache/strategies/risk-cache.strategy.ts`
- `apps/backend/src/modules/cache/cache.module.ts`

### Cola de Mensajes
- `apps/backend/src/modules/jobs/producers/job.producer.ts`
- `apps/backend/src/modules/jobs/processors/notification.processor.ts`
- `apps/backend/src/modules/jobs/processors/audit-log.processor.ts`
- `apps/backend/src/modules/jobs/jobs.module.ts`

### Créditos
- `apps/backend/src/modules/credits/infrastructure/controllers/create-credit.controller.ts`
- `apps/backend/src/modules/credits/application/use-cases/create-credit.usecase.ts`
- `apps/backend/src/modules/credits/application/use-cases/update-credit-status.usecase.ts`
- `apps/backend/src/modules/credits/domain/entities/credit.entity.ts`
- `apps/backend/src/modules/credits/infrastructure/listeners/credit-events.listener.ts`

### Risk Engine
- `apps/backend/src/modules/risk-engine/application/services/risk-engine.service.ts`
- `apps/backend/src/modules/risk-engine/infrastructure/listeners/application-created.listener.ts`

### Eventos
- `apps/backend/src/modules/events/gateways/events.gateway.ts`
- `apps/backend/src/modules/events/services/events.service.ts`
- `apps/backend/src/modules/credits/domain/events/application-created.event.ts`
- `apps/backend/src/modules/credits/domain/events/application-approved.event.ts`
- `apps/backend/src/modules/credits/domain/events/status-changed.event.ts`

---

## 9. Notas Importantes

### Webhooks
- ⚠️ Los webhooks **NO están integrados automáticamente** con los eventos de dominio
- Para activarlos, se necesitan listeners adicionales que llamen a `WebhooksService.dispatch()`

### Cache
- El cache se invalida automáticamente cuando se modifican créditos
- Los TTLs están optimizados para balance entre frescura y rendimiento
- Se puede invalidar manualmente si es necesario

### Cola de Mensajes
- Las notificaciones se procesan de forma asíncrona para no bloquear operaciones
- Los trabajos tienen reintentos automáticos con backoff exponencial
- Las estadísticas de colas están disponibles para monitoreo

### Risk Engine
- ⚠️ `RiskEngineService` actualiza directamente la BD en lugar de usar `SetRiskEvaluationUseCase`
- La evaluación de historial crediticio está simulada (hash determinista)
- La verificación documental está hardcodeada a 85

### WebSockets
- Los eventos se emiten en tiempo real a los clientes conectados
- Los clientes se suscriben a salas por país o por aplicación
- La conexión se mantiene activa mientras el cliente esté conectado

---

**Última actualización**: 2026-02-03
