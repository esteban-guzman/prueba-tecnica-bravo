# Informe de dependencias - Loan Application System

Fecha: 2026-02-03

## Resumen rápido
- Resultado de `npm outdated` en root, `apps/backend` y `apps/frontend`: no se encontraron paquetes marcados como "outdated" (salida `{}`).
- Sin embargo detecté un posible conflicto de peer-dependencies que previamente bloqueó `npm install`: `@liaoliaots/nestjs-redis@^9.0.5` en el backend.

## Hallazgos detallados

1) Estado general

- `npm outdated --workspaces --json` devolvió `{}` en root.
- `npm outdated --json` devolvió `{}` tanto en `apps/backend` como en `apps/frontend`.

Esto indica que, según la resolución actual (y sin instalaciones previas en este entorno), npm no marca actualizaciones pendientes. Aun así, los conflictos de peer-deps pueden ocurrir al instalar paquetes si las versiones en package.json no son compatibles con las versiones instaladas/solicitadas.

2) Conflicto observado (registro previo)

- Error durante `make install` (adjunto en terminal): npm ERESOLVE señalaba que `@liaoliaots/nestjs-redis@9.0.5` tenía un peer de `@nestjs/common@"^9.0.0"` mientras el proyecto usa `@nestjs/common@^10.x`.

3) Comprobación de la librería `@liaoliaots/nestjs-redis`

- Versión instalada en `apps/backend/package.json`: `^9.0.5`
- Versión más reciente disponible: `10.0.0`
- PeerDependencies de la versión `latest` (consulta NPM):
  - `@nestjs/common`: `^10.0.0`
  - `@nestjs/core`: `^10.0.0`
  - `ioredis`: `^5.0.0`

Conclusión: la versión `10.0.0` de `@liaoliaots/nestjs-redis` es compatible con NestJS v10. Actualizar a esa versión debería resolver el conflicto de peer-deps que viste.

## Recomendaciones y pasos sugeridos

1. Actualación segura del adaptador Redis (recomendado)

```bash
cd apps/backend
npm install @liaoliaots/nestjs-redis@^10.0.0
```

2. Actualizar dependencias del backend/frontend de forma global (opcional pero recomendado)

Usar `npm-check-updates` para actualizar package.json automáticamente y luego instalar:

```bash
# instalar npm-check-updates (si no lo tienes)
npm install -g npm-check-updates

# Backend
cd apps/backend
ncu -u
npm install

# Frontend
cd ../frontend
ncu -u
npm install
```

3. Si encuentras nuevos conflictos de peer-deps mientras actualizas:

- Para desarrollo rápido: `npm install --legacy-peer-deps`
- Para solución correcta: preferir actualizar la dependencia problemática a una versión compatible o reemplazarla por alternativa mantenida (ej. usar `ioredis` directamente y un provider de Nest si no hay versión compatible).

4. Pruebas post-actualización

- Ejecutar lints/tests y migraciones:
  - `cd apps/backend && npm run lint && npm run test`
  - `make dev-infra && make migrate && make dev-backend && make dev-frontend`

## Acciones propuestas (priorizadas)
1. Actualizar `@liaoliaots/nestjs-redis` a `^10.0.0` en `apps/backend` y ejecutar `npm install`.
2. Ejecutar `ncu -u` en backend/frontend y revisar cambios (hacer commit en rama aparte).
3. Ejecutar la suite de pruebas y validar manualmente la app en local.

## Notas finales
- `npm outdated` devolvió `{}` en este entorno sandbox; recomiendo ejecutar los comandos `ncu` y `npm outdated` también en tu máquina local después de instalar dependencias para obtener el estado real con node_modules presentes.

Si quieres, aplico los cambios en `apps/backend/package.json` para subir `@liaoliaots/nestjs-redis` a `^10.0.0` y genero los comandos exactos para actualizar el monorepo. ¿Quieres que proceda con eso ahora (haré los cambios en una rama y crearé un commit)? 

