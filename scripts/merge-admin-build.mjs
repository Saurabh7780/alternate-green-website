// Copies the admin build (admin/dist) into the public build at dist/admin,
// so a single Vercel deployment serves the site at "/" and the admin at "/admin".
import { cpSync, existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const from = resolve(root, 'admin/dist');
const to = resolve(root, 'dist/admin');

if (!existsSync(from)) {
  console.error('admin/dist not found. Run "npm run build:admin" first.');
  process.exit(1);
}

rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
console.log('Admin build copied to dist/admin');
