#!/usr/bin/env sh
# Genera un paquete .skill (zip con la carpeta de la skill) por cada skill, en español
# (skills/) y en inglés (skills-en/), listo para subirlo a Claude.
# Builds one .skill package per skill, Spanish (skills/) and English (skills-en/).
set -eu
raiz=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
mkdir -p "$raiz/dist"
for carpeta in skills skills-en; do
  [ -d "$raiz/$carpeta" ] || continue
  cd "$raiz/$carpeta"
  for skill in */; do
    nombre=${skill%/}
    rm -f "$raiz/dist/$nombre.skill"
    zip -qr "$raiz/dist/$nombre.skill" "$nombre"
    echo "dist/$nombre.skill"
  done
done
