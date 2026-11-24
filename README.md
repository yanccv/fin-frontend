# Fondo Interactivo de Negocios Plus

Plataforma web multi-módulo construida con Angular 18, Bootstrap 5 y Angular Material.

Módulos: página principal (Fin), Universidad, Negocios y Dashboard administrativo.

## Desarrollo con Docker (ng serve)

La forma verificada de levantar el frontend es con `frontend/start-frontend.sh`. El script usa la imagen Docker `ng18-migrate:latest` (construida desde el `Dockerfile` de la raíz del proyecto) y no requiere instalar dependencias en el host.

```bash
cd frontend
./start-frontend.sh
```

Luego abre `http://localhost:4200`.

Comportamiento:

- Reutiliza la imagen `ng18-migrate:latest` si ya existe; no la reconstruye en cada arranque.
- Monta `frontend/` sobre `/app` y mantiene `/app/node_modules` en un volumen anónimo de la imagen, para que el código fuente local se refleje sin ocultar las dependencias empaquetadas.
- Si el contenedor `ng18-serve` ya está corriendo, no crea uno nuevo.

Opciones útiles:

```bash
./start-frontend.sh --rebuild  # reconstruye la imagen y recrea el contenedor
./start-frontend.sh --logs     # sigue los logs del contenedor
./start-frontend.sh --stop     # elimina el contenedor ng18-serve
```

## Desarrollo local (sin Docker)

La imagen ya contiene las dependencias. Para una instalación local fuera de Docker, usa `npm ci --legacy-peer-deps` (no `npm install`): `ng-recaptcha@13.2.1` declara peer dependency de Angular 17, mientras el proyecto usa Angular 18.

```bash
npm ci --legacy-peer-deps
npx ng serve
```

## Build

```bash
npx ng build
```

## Versiones

- Angular 18.2.14
- Angular Material 18.2.14
- Bootstrap 5.3.3
- RxJS ~7.8.0
