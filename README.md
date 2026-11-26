# Fondo Interactivo de Negocios Plus

Plataforma web multi-módulo construida con Angular 18, Bootstrap 5 y Angular Material.

Módulos: página principal (Fin), Universidad, Negocios y Dashboard administrativo.

## Desarrollo con Docker (ng serve)

La forma recomendada de levantar el frontend en desarrollo es con `frontend/start-frontend.sh`. Usa la imagen Docker `ng18-migrate:latest` (construida desde el `Dockerfile` de la raíz del repo) y no requiere instalar dependencias en el host.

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

> Nota: la rama `mejora/fase-1` incluye SSR (`@angular/ssr`) y un `Dockerfile` dentro de `frontend/` orientado a runtime SSR (puerto 4000). Para desarrollo con `ng serve` en `localhost:4200`, usa el flujo anterior con el `Dockerfile` de la raíz.

## Desarrollo local (sin Docker)

```bash
npm install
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
