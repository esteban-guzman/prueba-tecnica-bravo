# Análisis de Escalabilidad y Arquitectura con Kubernetes

## Resumen Ejecutivo

Este documento explica cómo el sistema Bravo Credit escala horizontalmente usando Kubernetes, la arquitectura modular del backend, y las decisiones de diseño que permiten escalabilidad, mantenibilidad y alta disponibilidad.

---

## 1. Arquitectura General: Monolito Modular

### Decisión de Arquitectura

Se eligió una **arquitectura de monolito modular** en lugar de microservicios por las siguientes razones:

1. **Complejidad Operacional Reducida**: Un solo despliegue simplifica CI/CD, monitoreo y debugging
2. **Comunicación Eficiente**: Los módulos se comunican mediante eventos internos (EventEmitter2) sin latencia de red
3. **Transacciones ACID**: Operaciones complejas pueden ejecutarse en una sola transacción de base de datos
4. **Desarrollo Ágil**: Equipos pequeños pueden trabajar en módulos sin necesidad de coordinar múltiples servicios
5. **Escalabilidad Horizontal**: Kubernetes permite escalar el monolito completo según demanda

### Ventajas para Escalabilidad

- **Escalado Uniforme**: Todos los módulos escalan juntos, evitando cuellos de botella en módulos específicos
- **Cache Compartido**: Redis es compartido por todas las instancias, maximizando hit rate
- **Pool de Conexiones**: PostgreSQL maneja conexiones de múltiples pods eficientemente
- **Eventos Distribuidos**: EventEmitter2 funciona dentro de cada pod, pero los eventos críticos se propagan vía WebSockets

---

## 2. Escalabilidad Horizontal con Kubernetes

### Configuración de Escalado Automático (HPA)

```yaml
# infrastructure/k8s/backend/hpa.yaml
minReplicas: 2      # Mínimo 2 pods para alta disponibilidad
maxReplicas: 10     # Máximo 10 pods según carga
targetCPU: 70%      # Escala cuando CPU > 70%
targetMemory: 80%   # Escala cuando memoria > 80%
```

**Estrategia de Escalado:**
- **Escalado Proactivo**: Mínimo de 2 réplicas garantiza disponibilidad incluso sin carga
- **Escalado Reactivo**: HPA monitorea métricas y escala automáticamente
- **Escalado Gradual**: Kubernetes añade/quita pods de forma gradual

### Distribución de Carga

```
                    ┌─────────────┐
                    │   Ingress   │
                    │  (Nginx)    │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
   │ Backend  │       │ Backend  │       │ Backend  │
   │  Pod 1   │       │  Pod 2   │       │  Pod N   │
   └────┬─────┘       └────┬─────┘       └────┬─────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
   │PostgreSQL│       │  Redis  │       │  Redis  │
   │Primary   │       │ Master  │       │ Replica │
   └──────────┘       └─────────┘       └─────────┘
```

**Load Balancing:**
- Kubernetes Service usa round-robin por defecto
- Cada pod es independiente y stateless
- Session affinity no requerida (JWT tokens sin estado)

---

## 3. Análisis Detallado de Módulos Backend

### 3.1 Módulo: Credits (Aplicaciones de Crédito)

**Ubicación**: `apps/backend/src/modules/credits/`

**Responsabilidades:**
- Gestión del ciclo de vida de créditos (CRUD)
- Validación de reglas de negocio
- Transiciones de estado
- Historial de cambios

**Estructura DDD:**
```
credits/
├── domain/              # Lógica de negocio pura
│   ├── entities/       # Credit (entidad raíz)
│   ├── value-objects/  # Money, DocumentNumber, CreditStatus
│   ├── events/         # Domain events (CreditCreated, StatusChanged)
│   └── repositories/   # Interfaces (abstracción)
├── application/        # Casos de uso y orquestación
│   ├── use-cases/      # CreateCredit, UpdateStatus, etc.
│   ├── dto/            # Data Transfer Objects
│   └── factories/      # Creación de Value Objects
└── infrastructure/     # Implementaciones técnicas
    ├── controllers/    # Endpoints REST
    ├── persistence/    # TypeORM entities y repositorios
    └── listeners/      # Event listeners
```

**Por qué esta estructura:**
- **Separación de Responsabilidades**: Domain no depende de infraestructura
- **Testabilidad**: Domain puede testearse sin TypeORM/HTTP
- **Mantenibilidad**: Cambios en BD no afectan lógica de negocio
- **Escalabilidad**: Use cases pueden ejecutarse en paralelo sin conflictos

**Escalabilidad:**
- ✅ Stateless: Cada request es independiente
- ✅ Cacheable: Resultados cacheados en Redis (TTL: 10 min)
- ✅ Paralelizable: Múltiples pods procesan requests simultáneamente

---

### 3.2 Módulo: Risk Engine (Motor de Riesgo)

**Ubicación**: `apps/backend/src/modules/risk-engine/`

**Responsabilidades:**
- Evaluación de riesgo crediticio
- Cálculo de scores ponderados
- Determinación de niveles de riesgo
- Integración con servicios externos (simulados)

**Estructura:**
```
risk-engine/
├── domain/
│   ├── value-objects/  # RiskScore, RiskLevel
│   └── events/         # RiskEvaluated
├── application/
│   ├── calculators/     # DebtCalculator, CreditHistoryCalculator, etc.
│   ├── services/       # RiskEngineService (orquestador)
│   └── config/         # Configuraciones por país
└── infrastructure/
    └── controllers/    # Endpoints de evaluación
```

**Por qué esta estructura:**
- **Calculadores Independientes**: Cada calculador es una unidad atómica
- **Configuración por País**: Fácil añadir nuevos países sin modificar código
- **Cache de Resultados**: Resultados cacheados para evitar recálculos
- **Procesamiento Paralelo**: Calculadores ejecutados con `Promise.all()`

**Escalabilidad:**
- ✅ CPU-Intensive: Beneficia de múltiples pods
- ✅ Cacheable: Resultados cacheados (TTL: 30 min)
- ✅ Asíncrono: Evaluaciones pueden procesarse en background jobs

**Optimizaciones:**
- Cálculos paralelos dentro de cada evaluación
- Cache de configuraciones por país (TTL: 1 hora)
- Invalidación selectiva de cache al re-evaluar

---

### 3.3 Módulo: Cache

**Ubicación**: `apps/backend/src/modules/cache/`

**Responsabilidades:**
- Abstracción de Redis
- Estrategias de cache por dominio
- Invalidación inteligente

**Estructura:**
```
cache/
├── services/
│   └── cache.service.ts        # Wrapper de Redis
└── strategies/
    ├── application-cache.strategy.ts  # Cache de créditos
    └── risk-cache.strategy.ts         # Cache de evaluaciones
```

**Por qué esta estructura:**
- **Abstracción**: Fácil cambiar de Redis a otro sistema
- **Estrategias Específicas**: Cada dominio tiene su estrategia de cache
- **Invalidación Inteligente**: Patrones de invalidación por dominio

**Escalabilidad:**
- ✅ Redis Cluster: Soporta múltiples réplicas
- ✅ Cache Distribuido: Todas las instancias comparten cache
- ✅ TTLs Optimizados: Balance entre frescura y rendimiento

**TTLs Configurados:**
- Crédito individual: 10 minutos
- Listas paginadas: 5 minutos
- Estadísticas: 15 minutos
- Configuración de riesgo: 1 hora
- Resultado de evaluación: 30 minutos

---

### 3.4 Módulo: Jobs (Colas Asíncronas)

**Ubicación**: `apps/backend/src/modules/jobs/`

**Responsabilidades:**
- Procesamiento asíncrono de tareas pesadas
- Reintentos automáticos
- Gestión de colas BullMQ

**Estructura:**
```
jobs/
├── producers/
│   └── job.producer.ts         # Creación de jobs
└── processors/
    ├── notification.processor.ts    # Envío de notificaciones
    └── audit-log.processor.ts       # Logs de auditoría
```

**Por qué esta estructura:**
- **Desacoplamiento**: Operaciones pesadas no bloquean requests HTTP
- **Resiliencia**: Reintentos automáticos con backoff exponencial
- **Escalabilidad**: Múltiples workers procesan jobs en paralelo

**Escalabilidad:**
- ✅ Workers Independientes: Cada pod puede tener múltiples workers
- ✅ Redis como Broker: Escalable horizontalmente
- ✅ Procesamiento Paralelo: Múltiples jobs simultáneos

**Configuración de Reintentos:**
- Notificaciones: 5 intentos, backoff exponencial (2s inicial)
- Audit Logs: 3 intentos, backoff exponencial (1s inicial)

---

### 3.5 Módulo: Events (WebSockets)

**Ubicación**: `apps/backend/src/modules/events/`

**Responsabilidades:**
- Comunicación en tiempo real con frontend
- Broadcasting de eventos de dominio
- Gestión de salas por país/aplicación

**Estructura:**
```
events/
├── gateways/
│   └── events.gateway.ts       # Socket.io gateway
└── services/
    └── events.service.ts       # Servicio de eventos
```

**Por qué esta estructura:**
- **Tiempo Real**: Usuarios ven cambios instantáneamente
- **Salas por País**: Filtrado eficiente de eventos
- **Desacoplamiento**: Gateway separado de lógica de negocio

**Escalabilidad:**
- ⚠️ Sticky Sessions: Requiere session affinity en Kubernetes
- ✅ Redis Adapter: Socket.io puede usar Redis para multi-pod
- ✅ Broadcasting Eficiente: Solo a salas relevantes

**Recomendación para Producción:**
- Usar `@socket.io/redis-adapter` para broadcasting entre pods
- Configurar session affinity en Service de Kubernetes

---

### 3.6 Módulo: Webhooks

**Ubicación**: `apps/backend/src/modules/webhooks/`

**Responsabilidades:**
- Registro de webhooks externos
- Envío de eventos a sistemas externos
- Firma HMAC-SHA256 para seguridad

**Estructura:**
```
webhooks/
├── application/
│   └── services/
│       └── webhooks.service.ts
└── infrastructure/
    ├── controllers/
    └── listeners/
        └── webhooks-events.listener.ts
```

**Por qué esta estructura:**
- **Integración Externa**: Permite notificar sistemas externos
- **Event-Driven**: Se dispara automáticamente con eventos de dominio
- **Seguridad**: Firma HMAC garantiza autenticidad

**Escalabilidad:**
- ✅ Stateless: Cada envío es independiente
- ✅ Timeout Configurado: 5 segundos por webhook
- ✅ Promise.allSettled: Múltiples webhooks en paralelo

---

### 3.7 Módulo: Countries (Validaciones por País)

**Ubicación**: `apps/backend/src/modules/countries/`

**Responsabilidades:**
- Validación de documentos (DNI, CURP, NIF)
- Validación de teléfonos
- Validación de montos
- Factory pattern para validadores por país

**Estructura:**
```
countries/
├── domain/
│   └── validators/     # SpainValidator, MexicoValidator, etc.
├── application/
│   ├── factories/
│   └── services/
└── infrastructure/
    └── controllers/
```

**Por qué esta estructura:**
- **Extensibilidad**: Fácil añadir nuevos países
- **Strategy Pattern**: Cada país tiene su validador
- **Validación Centralizada**: Lógica de validación en un solo lugar

**Escalabilidad:**
- ✅ Stateless: Validaciones puras sin estado
- ✅ Cacheable: Resultados de validación pueden cachearse
- ✅ CPU-Efficient: Validaciones rápidas, bajo costo computacional

---

### 3.8 Módulo: Bank Providers (Integración Bancaria)

**Ubicación**: `apps/backend/src/modules/bank-providers/`

**Responsabilidades:**
- Abstracción de APIs bancarias
- Adaptadores por país (simulados)
- Factory para seleccionar adaptador

**Estructura:**
```
bank-providers/
├── domain/
│   └── interfaces/
│       └── bank-provider.interface.ts
├── application/
│   └── factories/
└── infrastructure/
    └── adapters/       # SpainBankAdapter, MexicoBankAdapter, etc.
```

**Por qué esta estructura:**
- **Abstracción**: Fácil cambiar de mock a APIs reales
- **Adapter Pattern**: Cada banco tiene su adaptador
- **Testeable**: Interfaces permiten mocks en tests

**Escalabilidad:**
- ✅ Stateless: Cada llamada es independiente
- ✅ Timeout Configurado: Evita bloqueos largos
- ✅ Retry Logic: Puede implementarse en adaptadores

---

### 3.9 Módulo: Auth (Autenticación)

**Ubicación**: `apps/backend/src/modules/auth/`

**Responsabilidades:**
- Autenticación JWT
- Gestión de usuarios
- Guards y decoradores para autorización

**Estructura:**
```
auth/
├── domain/
│   ├── entities/
│   └── interfaces/
├── application/
│   ├── use-cases/
│   └── services/
└── infrastructure/
    ├── controllers/
    ├── guards/
    └── strategies/
```

**Por qué esta estructura:**
- **JWT Stateless**: No requiere sesiones en servidor
- **Guards Reutilizables**: Protección de endpoints modular
- **Decoradores**: Sintaxis limpia para roles/países

**Escalabilidad:**
- ✅ Stateless: JWT permite escalado horizontal sin sticky sessions
- ✅ Sin Estado Compartido: Cada pod valida tokens independientemente
- ✅ Cacheable: Información de usuario puede cachearse

---

### 3.10 Módulo: Notifications

**Ubicación**: `apps/backend/src/modules/notifications/`

**Responsabilidades:**
- Envío de notificaciones (email, SMS)
- Integración con colas de jobs
- Listeners de eventos de dominio

**Estructura:**
```
notifications/
├── application/
│   └── services/
└── infrastructure/
    └── listeners/
```

**Por qué esta estructura:**
- **Desacoplamiento**: Notificaciones no bloquean operaciones principales
- **Event-Driven**: Se dispara automáticamente con eventos
- **Jobs Asíncronos**: Procesamiento en background

**Escalabilidad:**
- ✅ Jobs Asíncronos: No bloquea requests HTTP
- ✅ Múltiples Workers: Procesamiento paralelo de notificaciones
- ✅ Reintentos Automáticos: Resiliencia ante fallos temporales

---

## 4. Escalabilidad de Base de Datos

### PostgreSQL

**Configuración en Kubernetes:**
- StatefulSet para persistencia
- PersistentVolumeClaims para almacenamiento
- Readiness/Liveness probes

**Estrategias de Escalado:**

1. **Escalado Vertical**: Aumentar recursos del pod (CPU/RAM)
2. **Escalado Horizontal**: 
   - Primary-Replica: Un primary para escritura, múltiples replicas para lectura
   - Connection Pooling: PgBouncer para gestionar conexiones eficientemente

**Índices Optimizados:**
```sql
-- Índices para consultas frecuentes
CREATE INDEX idx_applications_country_status ON applications(country, status, created_at);
CREATE UNIQUE INDEX idx_applications_document_country ON applications(document_number, country);
```

**Connection Pooling:**
- TypeORM pool configurado: min: 5, max: 20 conexiones por pod
- Con 10 pods: máximo 200 conexiones simultáneas
- PostgreSQL puede manejar miles de conexiones con pooler

---

### Redis

**Configuración en Kubernetes:**
- StatefulSet para persistencia
- Posibilidad de Redis Cluster para alta disponibilidad

**Estrategias de Escalado:**

1. **Escalado Vertical**: Aumentar memoria del pod
2. **Escalado Horizontal**: 
   - Redis Cluster: Sharding automático de datos
   - Redis Sentinel: Alta disponibilidad con failover automático

**Uso Actual:**
- Cache de aplicaciones y evaluaciones de riesgo
- Broker de colas BullMQ
- TTLs optimizados para balance entre frescura y rendimiento

---

## 5. Patrones de Escalabilidad Implementados

### 5.1 CQRS (Command Query Responsibility Segregation)

**Implementación:**
- Commands (Write): Use Cases que modifican estado
- Queries (Read): Use Cases que solo leen datos

**Beneficios:**
- Optimización independiente de lecturas y escrituras
- Cache más efectivo en queries
- Escalado independiente de lecturas

### 5.2 Event Sourcing (Parcial)

**Implementación:**
- Domain Events capturan cambios de estado
- StatusHistory guarda historial de transiciones
- Eventos se emiten para integración

**Beneficios:**
- Auditoría completa
- Posibilidad de reconstruir estado
- Integración con sistemas externos vía eventos

### 5.3 Cache-Aside Pattern

**Implementación:**
- ApplicationCacheStrategy: Cache de créditos
- RiskCacheStrategy: Cache de evaluaciones
- Invalidación automática al modificar datos

**Flujo:**
```
1. Request → Check Cache
2. Cache Hit → Return cached data
3. Cache Miss → Query DB → Cache result → Return data
4. Write → Update DB → Invalidate cache
```

### 5.4 Circuit Breaker (Recomendado)

**No implementado actualmente**, pero recomendado para:
- Llamadas a servicios externos (bancos, buró de crédito)
- Prevenir cascading failures
- Fallback a valores por defecto

---

## 6. Métricas y Monitoreo para Escalado

### Métricas Clave a Monitorear

1. **CPU y Memoria por Pod**
   - Target: CPU < 70%, Memory < 80%
   - HPA escala automáticamente

2. **Latencia de Requests**
   - P50, P95, P99
   - Alertas si P95 > 500ms

3. **Throughput**
   - Requests por segundo
   - Escalar si throughput se satura

4. **Cache Hit Rate**
   - Target: > 80%
   - Bajo hit rate indica necesidad de optimizar cache

5. **Database Connections**
   - Monitorear pool de conexiones
   - Escalar si conexiones se agotan

6. **Queue Depth (BullMQ)**
   - Monitorear tamaño de colas
   - Escalar workers si colas crecen

---

## 7. Limitaciones y Consideraciones

### Limitaciones Actuales

1. **WebSockets con Múltiples Pods**
   - Requiere Redis adapter para broadcasting entre pods
   - Session affinity necesario en Service

2. **Transacciones Distribuidas**
   - No soportadas (monolito evita necesidad)
   - Eventual consistency aceptable para algunos casos

3. **Database como Cuello de Botella**
   - Escalado vertical limitado
   - Considerar read replicas para alta carga de lectura

### Mejoras Futuras para Escalabilidad

1. **Read Replicas de PostgreSQL**
   - Separar lecturas de escrituras
   - TypeORM puede configurarse para usar replicas

2. **Redis Cluster**
   - Sharding automático
   - Alta disponibilidad

3. **CDN para Frontend**
   - Cachear assets estáticos
   - Reducir carga en pods de frontend

4. **API Gateway**
   - Rate limiting
   - Request routing avanzado
   - API versioning

---

## 8. Conclusión

El sistema Bravo Credit está diseñado para escalar horizontalmente usando Kubernetes:

✅ **Escalado Automático**: HPA ajusta réplicas según carga
✅ **Stateless Design**: Todos los pods son intercambiables
✅ **Cache Distribuido**: Redis compartido maximiza hit rate
✅ **Arquitectura Modular**: Fácil mantener y extender
✅ **Event-Driven**: Desacoplamiento permite escalado independiente
✅ **Jobs Asíncronos**: Operaciones pesadas no bloquean requests

**Capacidad Estimada:**
- Con 10 pods backend: ~5,000-10,000 requests/segundo
- Con Redis Cluster: Cache puede escalar a millones de keys
- Con PostgreSQL replicas: Lecturas pueden escalar horizontalmente

El diseño actual permite escalar de forma eficiente manteniendo simplicidad operacional y costos controlados.
