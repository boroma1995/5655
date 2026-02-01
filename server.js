#!/usr/bin/env node
// Start Next.js server
const { spawn } = require('child_process');
const path = require('path');

const port = process.env.PORT || '9002';
const appDir = process.cwd();

console.log('[Server] Starting Next.js on port', port);
console.log('[Server] App directory:', appDir);

// Run next start directly
const nextStart = spawn('node', [
  path.join(appDir, 'node_modules/.bin/next'),
  'start',
  '--port', port
], {
  cwd: appDir,
  env: { ...process.env, NODE_ENV: 'production', PORT: port },
  stdio: 'inherit'
});

nextStart.on('error', (err) => {
  console.error('[Server] Error:', err);
  process.exit(1);
});

nextStart.on('exit', (code) => {
  console.log('[Server] Next.js exited with code', code);
  process.exit(code || 0);
});




