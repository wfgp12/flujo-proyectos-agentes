#!/usr/bin/env node
// Prueba los carriles de test-guard.mjs. Uso: node scripts/probar-hook.mjs
// Checks the lanes enforced by test-guard.mjs.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const hook = path.join(
  import.meta.dirname,
  '../skills/project-development/assets/hooks/test-guard.mjs',
);
const base = mkdtempSync(path.join(tmpdir(), 'hook-'));
const repo = path.join(base, 'app');
const env = { ...process.env, CLAUDE_PROJECT_DIR: repo };
delete env.AGENT_ROLE;

// [agente, archivo, ¿puede escribir?]
const casos = [
  ['implementer', 'app/src/a.ts', true],
  ['implementer', 'app/src/a.spec.ts', false],
  ['implementer', 'app/criteria/login.md', false],
  ['implementer', 'app/criteria/_template.md', true],
  ['implementer', 'app-tester/src/a.ts', false],
  [undefined, 'app/src/a.spec.ts', false], // arquitecto: sesión principal
  [undefined, 'coordination/lessons.md', true],
  ['tester', 'app-tester/src/a.spec.ts', true],
  ['tester', 'app-tester/criteria/login.md', true],
  ['tester', 'app-tester/src/a.ts', false],
  ['tester', 'app/src/a.spec.ts', false],
  ['tester', 'coordination/lessons.md', false],
];

try {
  for (const r of ['app', 'app-tester']) mkdirSync(path.join(base, r, '.git'), { recursive: true });
  for (const [agente, archivo, permitido] of casos) {
    const input = JSON.stringify({
      agent_type: agente,
      tool_input: { file_path: path.join(base, archivo) },
    });
    const { status, stderr } = spawnSync(process.execPath, [hook], { input, env, encoding: 'utf8' });
    assert.equal(status, permitido ? 0 : 2, `${agente ?? 'arquitecto'} → ${archivo}: ${stderr}`);
  }
  console.log(`test-guard: ${casos.length} casos correctos`);
} finally {
  rmSync(base, { recursive: true, force: true });
}
