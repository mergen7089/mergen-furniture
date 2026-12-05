import { spawn } from 'node:child_process';

const tasks = [
  ['npx', ['@tailwindcss/cli', '-i', './src/input.css', '-o', './dist/css/style.css', '--watch']],
  ['npx', ['@tailwindcss/cli', '-i', './src/input.css', '-o', './dist/css/luxe.css', '--watch']],
  ['npx', ['esbuild', 'dist/js/luxe-src/index.js', '--bundle', '--format=iife', '--target=es2020', '--outfile=dist/js/luxe.js', '--watch']],
  ['npx', ['esbuild', 'dist/js/luxe-src/wishlist.js', '--bundle', '--format=iife', '--target=es2020', '--outfile=dist/js/wishlist.js', '--watch']]
];
const children = tasks.map(([command, args]) => spawn(command, args, {
  stdio: 'inherit',
  shell: process.platform === 'win32'
}));
let stopping = false;
function stopAll(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) if (!child.killed) child.kill();
  process.exitCode = code;
}
for (const child of children) {
  child.on('error', (error) => { console.error('Development process failed:', error); stopAll(1); });
  child.on('exit', (code) => { if (!stopping && code !== 0 && code !== null) stopAll(code); });
}
process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));
console.log('MERGEN dev: CSS, Luxe JS and Wishlist JS watchers are running.');
