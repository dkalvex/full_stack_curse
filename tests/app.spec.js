import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Cargamos los datos reales para que el test valide contra la misma fuente que usa la app.
globalThis.window = {};
new Function(readFileSync(new URL('../pensum-data.js', import.meta.url), 'utf8'))();
new Function(readFileSync(new URL('../topic-resources.js', import.meta.url), 'utf8'))();
const P = window.PENSUM;
const R = window.TOPIC_RESOURCES;

test.beforeEach(async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.errors = errors;
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText('Tu ruta Full Stack Junior')).toBeVisible({ timeout: 20_000 });
});

test('el dashboard carga sin errores y muestra el total de temas', async ({ page }) => {
  const total = P.cycles.reduce((n, c) => n + c.topicItems.length, 0);
  await expect(page.getByText(`de ${total} · 0%`)).toBeVisible();
  expect(page.errors).toEqual([]);
});

test('cada tema de cada ciclo muestra sus links de estudio', async ({ page }) => {
  await page.getByRole('button', { name: 'Abrir checklist del ciclo' }).click();
  for (const m of P.modules) {
    await page.getByRole('button', { name: `M${String(m.id).padStart(2, '0')}`, exact: true }).click();
    for (const c of m.cycleList) {
      if (m.cycleList.length > 1) await page.locator('button', { hasText: `Ciclo ${c.n}` }).filter({ hasText: c.title }).first().click();
      await expect(page.getByRole('heading', { name: c.title, exact: true })).toBeVisible();
      for (const t of c.topicItems) {
        const links = page.locator(`[data-topic="${t.id}"] .topic-links a`);
        await expect(links, `links de ${t.id}`).toHaveCount(R[t.id].length);
        await expect(links.first()).toHaveAttribute('href', R[t.id][0].u);
        await expect(links.first()).toHaveAttribute('target', '_blank');
      }
    }
  }
  expect(page.errors).toEqual([]);
});

test('abrir un link de estudio abre pestaña nueva y no marca el tema', async ({ page, context }) => {
  await page.getByRole('button', { name: 'Abrir checklist del ciclo' }).click();
  const topic = page.locator('[data-topic="c1-t8"]');
  const [popup] = await Promise.all([context.waitForEvent('page'), topic.locator('.topic-links a').first().click()]);
  await popup.waitForLoadState('domcontentloaded');
  expect(popup.url()).toContain('git-scm.com');
  await popup.close();
  await expect(topic.getByRole('checkbox')).not.toBeChecked();
});

test('marcar un tema persiste después de recargar', async ({ page }) => {
  await page.getByRole('button', { name: 'Abrir checklist del ciclo' }).click();
  const box = page.locator('[data-topic="c1-t1"]').getByRole('checkbox');
  await box.check();
  await expect(page.locator('[data-topic="c1-t1"] .topic-links')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Abrir checklist del ciclo' }).click();
  await expect(page.locator('[data-topic="c1-t1"]').getByRole('checkbox')).toBeChecked();
  await expect(page.getByText('1/10').first()).toBeVisible();
});
