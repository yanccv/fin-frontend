# Fondo Interactivo de Negocios Plus

Frontend Angular 18 de la plataforma Fin/FinPlus: página principal (Fin), Universidad, Negocios, login, perfil profesional y dashboard administrativo con control de acceso por menús (RBAC).

## Stack y estructura

- Angular 18.2 (NgModule, no standalone), Angular Material 18, Bootstrap 5.3, RxJS 7.8, ngx-paypal, ng-recaptcha 13.
- Rutas **lazy** en `src/app/app-routing.module.ts`: `pages/fin`, `pages/university`, `pages/negocios`, `pages/dashboard`, `pages/login`, `pages/perfil-profesional/:id`.
- Código reutilizable en `src/app/componentes/{common,fin,university,negocios,dashboard}`.
- Clientes HTTP en `src/app/servicios`, DTOs e interfaces en `src/app/interfaces`, guardas/utilidades en `src/app/utils`.
- Alias de `tsconfig.json`: `@componentes/*`, `@servicios/*`, `@interfaces/*`, `@pages/*`, `@entornos/*`, `@modulos/*`, `@utils/*`.
- SSR disponible (`@angular/ssr`, `server.ts`, `main.server.ts`, `tsconfig.server.json`) junto al arranque clásico `ng serve`.

Todos los servicios construyen las URLs como `${environment.backendApiUrl}${this.url}...`.

## Entornos

| Archivo | Uso |
|---|---|
| `src/environments/environment.ts` | Desarrollo: `backendApiUrl: '/api/'`, captcha Enterprise habilitado. |
| `src/environments/environment.docker.ts` | Build docker/SSR: captcha deshabilitado, `backendApiUrl: '/api/'`. |
| `src/environments/environment.cpanel.ts` | Plantilla para hosting compartido con hosts absolutos. |
| `src/environments/environment.prod.ts` | **No versionado** (ignorado por Git); debe generarse en el despliegue. |

`angular.json` define las configuraciones `development`, `production`, `docker` y `cpanel`; `defaultConfiguration` es `production`.

> **Caveat:** las configuraciones `production` y `docker` todavía apuntan su `fileReplacements` a `src/environments/environment.prod.ts`, que no está en el repo. Un `npx ng build` / `npm run build:ssr` desde un checkout limpio falla con *"The …environment.prod.ts path in file replacements does not exist"*. Para construir en local, copia `environment.docker.ts` a `environment.prod.ts` (o ajusta `angular.json` a `environment.docker.ts`). El flujo de desarrollo `ng serve` usa la configuración `development` y no necesita ese archivo.

## Desarrollo con Docker (recomendado)

```bash
cd frontend
./start-frontend.sh
# http://localhost:4200
```

`start-frontend.sh` usa `Dockerfileng` (dentro de `frontend/`, `node:20-bookworm-slim`) para construir la imagen `ng18-migrate:latest` y arranca el contenedor `ng18-serve` en `:4200`:

- Reutiliza la imagen si ya existe; no reconstruye en cada arranque.
- Monta `frontend/` en `/app` y deja `/app/node_modules` en un volumen anónimo, para ver el código local sin ocultar las dependencias instaladas en la imagen (`npm ci --legacy-peer-deps`, necesario por `ng-recaptcha@13`).
- Añade `host.docker.internal:host-gateway` para que `proxy.conf.json` redirija `/api` a `http://host.docker.internal:8080` (la API del compose local).
- Si el contenedor ya está corriendo, no crea otro.

```bash
./start-frontend.sh --rebuild  # reconstruye imagen y recrea el contenedor
./start-frontend.sh --logs     # sigue los logs
./start-frontend.sh --stop     # elimina ng18-serve
```

Desde la raíz del workspace, `./start.sh start dev` levanta PostgreSQL, MySQL, la API y este frontend en orden.

## Desarrollo local sin Docker

```bash
npm install
npx ng serve            # :4200, usa proxy.conf.json
```

`proxy.conf.json` apunta a `host.docker.internal:8080`; si no estás usando el contenedor, cambia el `target` a `http://localhost:8080`.

## Build

```bash
npx ng build --configuration development   # sin optimizar, suficiente para comprobar tipos
npx ng build --configuration production    # requiere environment.prod.ts
npx ng build --configuration docker        # SSR, requiere environment.prod.ts
npm run build:ssr                          # alias de ng build --configuration docker
npm run serve:ssr                          # node dist/server/server.mjs (:4000)
npx ng build --configuration cpanel        # hosts de cpanel
```

El `Dockerfile` de `frontend/` construye con `--configuration docker` y sirve SSR en `:4000`; `frontend/docker-compose.yml` añade nginx/WAF en `:80` para `prod`. Es distinto del `Dockerfileng` usado por `start-frontend.sh` para desarrollo.

Presupuestos de la configuración `production`: 500 kB / 2 MB de bundle inicial y 4 kB / 8 kB por estilo de componente.

## Autenticación

`AuthService` guarda `token` y `userInfo` en `localStorage` (a través de `safeLocalStorage`, resistente a entornos SSR/sin almacenamiento). `AuthInterceptor`:

- Añade `Authorization: Bearer <token>` a todas las peticiones cuando hay sesión.
- Persiste el JWT renovado que devuelve el backend en la cabecera `X-Renewed-Token`.
- Cierra la sesión cuando el backend responde `401`.

## RBAC en el cliente

`RbacService.load()` pide en paralelo `GET /api/permisos/me` y `GET /api/menu/list`, y construye un `RbacContext` con `perfiles`, `admin` y un mapa `permisos[menuId][acción]`. El resultado se guarda en `localStorage` bajo la clave `rbac`, ligado al token vigente; mientras el token no cambie, se reutiliza en memoria/disco.

- `PermisosGuard` protege rutas con `data: { permiso: { menuId | link, action } }`; si no hay permiso redirige a `/dashboard/home`.
- La directiva estructural `*appPermiso="'link'; action: 'edit'"` oculta elementos sin permiso.
- La barra de navegación consume el menú cacheado y, al cerrar sesión, llama a `rbac.clear()`.

No hace falta reconstruir ni limpiar almacenamiento para ver cambios de permisos: basta con **recargar la página**. La caché está ligada al token, de modo que si la edición del usuario devolvió un JWT nuevo, esa recarga obtiene el contexto actualizado del backend; para forzar una recarga completa, cierra sesión (`rbac.clear()`) y vuelve a entrar.

## Altas y edición de usuarios

`UsuariosService` expone:

- `add(form)` → `POST /api/usuarios/add` (registro público; el captcha sigue siendo obligatorio).
- `addInDashboard(form)` → el mismo endpoint, pero con el JWT del panel: **no pide captcha**. Envía `clave`/`rclave`, `perfilesActivos`, `areas`, `idciudad` e `idprofesion`; el backend fuerza el perfil `"Usuario"` y sincroniza `musuarios`.
- `updatePerfil(form)` → `PUT /api/usuarios/update`; si el backend devuelve token nuevo, actualiza `userInfo` y la sesión.

En el modal de perfil (`componentes/dashboard/perfil`) los perfiles y áreas se guardan con **Actualizar**. Se eliminó el botón “Guardar Permisos”: `saveOverrides()` solo escribía overrides de menús y respondía “No hay permisos para guardar” cuando no había overrides, por lo que inducía a error.

## Verificación

```bash
npm run lint                                  # angular-eslint (src/**/*.ts, src/**/*.html)
npx ng test --watch=false --browsers=ChromeHeadless
```

`npx ng test` por defecto abre Karma en modo watch con `Chrome`; en máquinas sin Chrome usa `ChromeHeadless`. El script `e2e` es Protractor heredado: verificar disponibilidad antes de usarlo. CI (`.gitlab-ci.yml`) solo ejecuta SAST y secret detection, así que conviene compilar/probar en local antes de subir cambios.
