#!/usr/bin/env bun
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dir, '..');
const dist = path.join(root, 'dist');
const pagesUrl = 'https://federicomargherit9.github.io/asteroid-frontier/';

function run(cmd, args, cwd = root, extraEnv = {}) {
  const result = spawnSync(cmd, args, {
    cwd,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  });
  if (result.error) throw new Error(`${cmd}: ${result.error.message}`);
  if (result.status !== 0) {
    throw new Error(`Comando fallito (${result.status}): ${cmd} ${args.join(' ')}`);
  }
}

function capture(cmd, args) {
  const result = spawnSync(cmd, args, { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(`Comando fallito: ${cmd} ${args.join(' ')}`);
  }
  return result.stdout.trim();
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

const branch = capture('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
if (branch !== 'main') {
  fail(`Sei sul branch "${branch}". Il deploy parte solo da main.`);
}

const trackedChanges = capture('git', ['status', '--porcelain', '--untracked-files=no']);
if (trackedChanges) {
  fail('Ci sono modifiche non committate. Committa (o metti da parte) le modifiche prima del deploy.');
}

const sha = capture('git', ['rev-parse', '--short', 'HEAD']);
console.log(`\n▶ Deploy di main @ ${sha}\n`);

run('bun', ['run', 'build']);
if (!fs.existsSync(path.join(dist, 'index.html'))) {
  fail('Build non valida: dist/index.html mancante.');
}

run('git', ['fetch', 'origin', 'gh-pages']);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'af-deploy-'));

try {
  run('git', ['worktree', 'add', '--detach', tmp, 'origin/gh-pages']);
  run('git', ['rm', '-rf', '--ignore-unmatch', '.'], tmp);

  for (const entry of fs.readdirSync(dist)) {
    fs.cpSync(path.join(dist, entry), path.join(tmp, entry), { recursive: true });
  }

  fs.writeFileSync(path.join(tmp, '.nojekyll'), '');
  fs.writeFileSync(
    path.join(tmp, '.deploy-meta.json'),
    `${JSON.stringify({ source: sha, builtAt: new Date().toISOString() }, null, 2)}\n`,
  );

  run('git', ['add', '-A'], tmp);
  run('git', ['commit', '-m', `Deploy build ${sha}`], tmp);
  run('git', ['push', 'origin', 'HEAD:gh-pages'], tmp, { GIT_TERMINAL_PROMPT: '0' });
} finally {
  spawnSync('git', ['worktree', 'remove', tmp, '--force'], { cwd: root, stdio: 'ignore' });
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log('\n✔ gh-pages aggiornato: GitHub Pages pubblicherà la nuova build entro circa un minuto.');
console.log(`  ${pagesUrl}\n`);
