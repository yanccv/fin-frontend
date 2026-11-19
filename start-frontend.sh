#!/usr/bin/env bash
# Arranca el frontend (ng serve en :4200) usando Docker.
# La imagen se construye solo si no existe o si se pide con --rebuild.
set -euo pipefail

FRONTEND="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$FRONTEND")"
DOCKERFILE="$ROOT/Dockerfile"
IMAGE="ng18-migrate:latest"
CONTAINER="ng18-serve"
PORT=4200
REBUILD=0
STOP=0
LOGS=0

usage() {
  cat <<EOF
Uso: $0 [opciones]

  --rebuild, -r   Reconstruir la imagen aunque ya exista (y recrear el contenedor)
  --stop,    -s   Eliminar el contenedor $CONTAINER
  --logs,    -l   Seguir los logs del contenedor
  -h, --help      Mostrar esta ayuda

Sin opciones: reutiliza la imagen $IMAGE si ya existe y arranca el contenedor.
EOF
}

while (($#)); do
  case "$1" in
    --rebuild|-r) REBUILD=1 ;;
    --stop|-s)    STOP=1 ;;
    --logs|-l)    LOGS=1 ;;
    -h|--help)    usage; exit 0 ;;
    *) echo "Opción desconocida: $1" >&2; usage >&2; exit 1 ;;
  esac
  shift
done

command -v docker >/dev/null 2>&1 || { echo "No se encontró docker" >&2; exit 1; }
[[ -f "$DOCKERFILE" ]] || { echo "No existe $DOCKERFILE" >&2; exit 1; }
[[ -d "$FRONTEND" ]] || { echo "No existe $FRONTEND" >&2; exit 1; }

if (( STOP )); then
  docker rm -f "$CONTAINER" >/dev/null 2>&1 || true
  echo "Contenedor $CONTAINER eliminado"
  exit 0
fi

if (( LOGS )); then
  docker container inspect "$CONTAINER" >/dev/null 2>&1 || { echo "El contenedor $CONTAINER no existe" >&2; exit 1; }
  exec docker logs -f "$CONTAINER"
fi

# El Dockerfile actual solo instala la CLI global: ng serve necesita node_modules del proyecto.
if [[ ! -x "$FRONTEND/node_modules/.bin/ng" ]]; then
  echo "Instalando dependencias del frontend..."
  (cd "$FRONTEND" && npm install --no-audit --no-fund)
fi

if (( REBUILD )) || ! docker image inspect "$IMAGE" >/dev/null 2>&1; then
  echo "Construyendo imagen $IMAGE..."
  docker build -t "$IMAGE" -f "$DOCKERFILE" "$ROOT"
else
  echo "Reutilizando imagen $IMAGE (usa --rebuild para recrearla)"
fi

if (( REBUILD )) && docker container inspect "$CONTAINER" >/dev/null 2>&1; then
  docker rm -f "$CONTAINER" >/dev/null
fi

if docker container inspect "$CONTAINER" >/dev/null 2>&1; then
  if [[ "$(docker inspect -f '{{.State.Running}}' "$CONTAINER")" == "true" ]]; then
    echo "$CONTAINER ya está corriendo en http://localhost:$PORT"
    exit 0
  fi
  echo "Arrancando contenedor existente $CONTAINER..."
  docker start "$CONTAINER"
else
  echo "Creando contenedor $CONTAINER..."
  docker run -d --name "$CONTAINER" \
    -p "$PORT:$PORT" \
    -v "$FRONTEND:/app" \
    "$IMAGE" \
    npx ng serve --host 0.0.0.0 --port "$PORT" --poll 2000
fi

sleep 3
if [[ "$(docker inspect -f '{{.State.Running}}' "$CONTAINER")" != "true" ]]; then
  echo "El contenedor se detuvo. Logs:" >&2
  docker logs "$CONTAINER" >&2
  exit 1
fi

echo "Frontend listo en http://localhost:$PORT"
echo "Logs: $0 --logs | Parar: $0 --stop"
