import { defineConfig } from '@playwright/test';
// BASE_URL=https://dkalvex.github.io/full_stack_curse/ npm run test:e2e  → corre contra GitHub Pages
const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:8080/';
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  use: { baseURL: BASE_URL, viewport: { width: 1300, height: 900 } },
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run serve', url: BASE_URL, reuseExistingServer: true },
});
