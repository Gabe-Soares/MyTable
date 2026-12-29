import { test, expect, _electron } from '@playwright/test';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

// Runs the built app (npm run build -w @mytable/portable) on a throwaway copy
// of a 0.5.0 data folder.
const root = path.resolve(import.meta.dirname, '..');
const fixture = path.join(root, 'packages/core/test/fixtures/v0.5.0-folder');
const W1 = '1700000000000-aaaaaaa';

let dir;
test.beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mytable-e2e-'));
  await fs.mkdir(path.join(dir, 'profile'));
  await fs.cp(fixture, path.join(dir, 'data'), { recursive: true });
});
test.afterEach(async () => {
  // The app's own log is what explains a failure seen only on CI.
  if (test.info().status !== test.info().expectedStatus) {
    console.log(await fs.readFile(path.join(dir, 'profile/debug.log'), 'utf-8').catch(() => 'no debug.log'));
  }
  await fs.rm(dir, { recursive: true, force: true, maxRetries: 5 });
});

const launch = async () => {
  const app = await _electron.launch({
    args: [path.join(root, 'apps/portable')],
    env: { ...process.env, MYTABLE_DATA_DIR: dir },
  });
  return { app, page: await app.firstWindow() };
};
const readEntities = async () => JSON.parse(await fs.readFile(path.join(dir, `data/worlds/${W1}/entities.json`), 'utf-8'));

test('opens 0.5.0 data and shows its images', async () => {
  const { app, page } = await launch();
  await expect(page.locator('.world-selector select')).toHaveValue(W1);
  await page.locator('.nav-btn[title="NPCs"]').click();
  await expect(page.getByText('Brom').first()).toBeVisible();
  const img = page.locator('.portrait img').first();
  await expect.poll(() => img.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
  await app.close();
});

test('an edit made right before closing is saved, without touching other worlds', async () => {
  const other = path.join(dir, 'data/worlds/1700000000001-bbbbbbb/entities.json');
  const before = (await fs.stat(other)).mtimeMs;
  const { app, page } = await launch();
  await page.locator('.nav-btn[title="Combates"]').click();
  await page.getByText('Emboscada').first().click();
  await page.getByPlaceholder('Notas do encontro...').fill('escrito e fechado na hora');
  const exited = app.waitForEvent('close');
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].close());
  await exited;
  expect((await readEntities()).encounters[0].notes).toBe('escrito e fechado na hora');
  expect((await fs.stat(other)).mtimeMs).toBe(before);
  const names = await fs.readdir(path.join(dir, `data/worlds/${W1}`));
  expect(names.filter((n) => n.includes('tmp'))).toEqual([]);
});

test('image attachments open in place', async () => {
  const { app, page } = await launch();
  await page.locator('.nav-btn[title="Notas"]').click();
  await page.getByText('Sessão 1').first().click();
  await page.locator('.attachment-link[title="mapa.png"]').click();
  await expect(page.locator('.modal-box img')).toBeVisible();
  await app.close();
});
