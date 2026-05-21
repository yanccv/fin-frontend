# Fondo Interactivo de Negocios Plus

Plataforma web multi-módulo construida con Angular 18, Bootstrap 5 y Angular Material.

Módulos: página principal (Fin), Universidad, Negocios y Dashboard administrativo.

## Desarrollo con Docker

```bash
# Construir imagen
docker build -t ng18-migrate:latest -f ../Dockerfile ..

# Iniciar servidor de desarrollo
docker run -d --name ng18-serve \
  -p 4200:4200 \
  -v "$(pwd):/app" \
  ng18-migrate:latest \
  npx ng serve --host 0.0.0.0 --port 4200 --poll 2000
```

Luego abre `http://localhost:4200`.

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
