#!/usr/bin/env node
// Guardia de carriles entre el agente tester y el resto (arquitecto e implementador).
//
// - El subagente "tester" solo escribe pruebas y criterios, y solo dentro de su worktree
//   (la carpeta del repo cuyo nombre termina en "-tester").
// - Cualquier otro agente no toca pruebas ni criterios, ni escribe dentro del worktree
//   del tester.
// - Es tester el subagente llamado "tester" o una sesión con ROL_AGENTE=tester.
//
// Manda la carpeta del archivo que se escribe (se busca su repo con ".git"), no la de la
// sesión: el arquitecto vive en la carpeta principal y lanza al tester sobre el worktree.
//
// Claude Code lo ejecuta antes de cada Edit/Write/MultiEdit/NotebookEdit (ver
// .claude/settings.json). Salir con código 2 bloquea la herramienta y devuelve stderr al
// agente. No cubre lo que se escriba desde Bash; esa vía la cierra el job
// "pruebas-protegidas" del CI.

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

// Ajusta estos patrones al repo (rutas relativas a la raíz, con "/"). Deben coincidir con
// los del job "pruebas-protegidas" del CI.
const PROTEGIDAS = [
  /\.(spec|test)\.[cm]?[jt]sx?$/, // pruebas junto al código
  /(^|\/)__tests__\//, // carpetas de pruebas de Jest
  /^test\//, // e2e
  /^e2e\//,
  /^criterios\/[^_]/, // criterios (la plantilla _plantilla.md queda libre)
];

const AGENTE_TESTER = 'tester';

function raizDelRepo(archivo, respaldo) {
  let carpeta = path.dirname(archivo);
  for (;;) {
    if (existsSync(path.join(carpeta, '.git'))) return carpeta;
    const padre = path.dirname(carpeta);
    if (padre === carpeta) return respaldo;
    carpeta = padre;
  }
}

function bloquear(mensaje) {
  console.error(`Bloqueado: ${mensaje}`);
  process.exit(2);
}

const entrada = JSON.parse(readFileSync(0, 'utf8'));
const sesion = path.resolve(process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd());
const destino = entrada.tool_input?.file_path ?? entrada.tool_input?.notebook_path;
if (!destino) process.exit(0);

const archivo = path.resolve(sesion, destino);
const raiz = raizDelRepo(archivo, sesion);
const relativa = path.relative(raiz, archivo).split(path.sep).join('/');
const esTester =
  entrada.agent_type === AGENTE_TESTER || process.env.ROL_AGENTE === AGENTE_TESTER;

if (relativa.startsWith('..')) {
  // Fuera de cualquier repo (por ejemplo ../coordinacion): el tester no escribe ahí.
  if (esTester) bloquear('el tester solo escribe pruebas y criterios dentro de su worktree.');
  process.exit(0);
}

const esProtegida = PROTEGIDAS.some((p) => p.test(relativa));
const enWorktreeTester = path.basename(raiz).endsWith(`-${AGENTE_TESTER}`);

if (esTester && !enWorktreeTester) {
  bloquear(
    `el tester solo escribe en su worktree (${path.basename(raiz)} no lo es). ` +
      'Usa la ruta absoluta del worktree que te dio el arquitecto.',
  );
}
if (esTester && !esProtegida) {
  bloquear(
    `el tester solo escribe pruebas y criterios, no "${relativa}". ` +
      'Si la prueba necesita código nuevo, déjala en rojo y descríbelo en tu reporte.',
  );
}
if (!esTester && enWorktreeTester) {
  bloquear(
    `"${relativa}" está en el worktree del tester, donde solo escribe el tester. ` +
      'Si hace falta algo ahí, pídeselo al arquitecto.',
  );
}
if (!esTester && esProtegida) {
  bloquear(
    `"${relativa}" es una prueba o un criterio y solo lo modifica el tester. ` +
      'Implementa hasta que las pruebas pasen; si crees que una está mal, detente y explica por qué.',
  );
}
process.exit(0);
