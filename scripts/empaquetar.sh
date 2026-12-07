#!/usr/bin/env sh
# Genera un paquete .skill (zip con la carpeta de la skill) por cada carpeta de skills/,
# listo para subirlo a Claude.
set -eu
raiz=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
mkdir -p "$raiz/dist"
cd "$raiz/skills"
for skill in */; do
  nombre=${skill%/}
  rm -f "$raiz/dist/$nombre.skill"
  zip -qr "$raiz/dist/$nombre.skill" "$nombre"
  echo "dist/$nombre.skill"
done
