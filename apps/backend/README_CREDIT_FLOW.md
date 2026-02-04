# Instrucciones: flujo de créditos (mock + BullMQ + WebSocket)

Resumen rápido:
- El endpoint principal es `POST /credits` (módulo `credits`). Crea la solicitud y publica el evento `CreditCreated`.
- Un listener en `risk-engine` encola un job `risk-evaluation` (BullMQ + Redis) para evaluar la solicitud en segundo plano.
- Cuando se completa la evaluación, se emite el evento `RiskEvaluated` y se notifica al frontend vía WebSocket (`/events` namespace).

Requisitos:
- Redis (para BullMQ)
- Node 18+ y dependencias del repositorio

Levantar Redis (rápido con Docker):
```bash
docker run -p 6379:6379 --name bravo-redis -d redis:7
```

Instalar dependencias e iniciar la aplicación (desde la raíz del monorepo):
```bash
# desde /home/estebanguz/Documentos/PROYECTOS/bravo
npm install
# Compilar / ejecutar el backend (según tu setup - ejemplo con Nest/NX)
npm run start:backend
```

Workers / processors:
- Los processors de BullMQ (`risk-evaluation`, `notifications`, `audit-log`) están registrados en `apps/backend/src/modules/jobs/jobs.module.ts`.
- Normalmente se ejecutan dentro del mismo proceso del backend si ejecutas la app; si quieres ejecutarlos por separado, arranca una instancia del backend enfocada a workers (config del proyecto).

Mock DB:
- `apps/backend/mock-db/banks.json` contiene datos mock por banco. Los adaptadores pueden leer esta fuente para simular información real de clientes.

Probar flujo:
1. Conecta el frontend al WebSocket en `ws://localhost:<PORT>/events` y suscríbete a la room `application:<creditId>` usando el mensaje `subscribe:application`.
2. Llama `POST /credits` con los datos requeridos.
3. Recibirás respuesta inmediata con el registro creado.
4. En background se ejecutará la evaluación de riesgo; cuando termine, recibirás eventos `credit:risk-evaluated` y `credit:status-changed` en la room de la aplicación.

Notas:
- Si prefieres no usar Docker, instala y ejecuta Redis localmente en el puerto 6379.
- Para desarrollo rápido puedes usar el adaptador mock (`MOCK`) o los adaptadores `MX/ES/PT` que simulan APIs.

