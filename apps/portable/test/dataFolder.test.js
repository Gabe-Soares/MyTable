import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { diff } from '../../../packages/core/src/persistence/engine.js';
import { createFolderAdapter } from '../../../packages/core/src/persistence/worldFolder.js';
import { ENTITY_KEYS } from '../../../packages/core/src/schema.js';
import { createFileDriver } from '../electron/files.js';

const FIXTURES = path.resolve(__dirname, '../../../packages/core/test/fixtures');
const FOLDER = path.join(FIXTURES, 'v0.5.0-folder');
const W1 = '1700000000000-aaaaaaa';

const nothingSaved = () => ({ worlds: new Map(), entities: Object.fromEntries(ENTITY_KEYS.map((k) => [k, new Map()])) });
const saveAll = (adapter, state) => adapter.save(diff(nothingSaved(), state), state);

async function snapshot(dir, base = dir) {
  const out = {};
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) Object.assign(out, await snapshot(full, base));
    else out[path.relative(base, full).replaceAll('\\', '/')] = (await fs.readFile(full)).toString('base64');
  }
  return out;
}

describe('data folder', () => {
  let tmp;
  let state;
  beforeEach(async () => {
    tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'mytable-'));
    state = JSON.parse(await fs.readFile(path.join(FIXTURES, 'state.json'), 'utf-8'));
  });
  afterEach(() => fs.rm(tmp, { recursive: true, force: true }));

  it('writes exactly the files 0.5.0 wrote', async () => {
    await saveAll(createFolderAdapter(createFileDriver(tmp)), state);
    expect(await snapshot(tmp)).toEqual(await snapshot(FOLDER));
  });

  it('reads a 0.5.0 folder back, with the right type for every file', async () => {
    const loaded = await createFolderAdapter(createFileDriver(FOLDER)).load();
    expect(loaded.state).toEqual(state);
  });

  it('starts empty when the folder does not exist yet', async () => {
    const { state: loaded } = await createFolderAdapter(createFileDriver(path.join(tmp, 'new'))).load();
    expect(loaded.worlds).toEqual([]);
  });

  it('rewrites only what changed and removes files nobody uses', async () => {
    await fs.cp(FOLDER, tmp, { recursive: true });
    const driver = createFileDriver(tmp);
    const write = vi.spyOn(driver, 'write');
    const adapter = createFolderAdapter(driver);
    const { state: loaded } = await adapter.load();
    const next = { ...loaded, npcs: [{ ...loaded.npcs[0], portrait: '' }] };
    await adapter.save({ worlds: [], deletedWorldIds: [], upserts: [], deletes: [], dirtyWorldIds: [W1], settings: null }, next);
    expect(write.mock.calls.map(([p]) => p)).toEqual([`worlds/${W1}/world.json`, `worlds/${W1}/entities.json`]);
    const files = Object.keys(await snapshot(tmp));
    expect(files.filter((f) => f.includes('/npc-'))).toEqual([]);
    expect(files.filter((f) => f.includes('/images/'))).toHaveLength(4);
  });

  it('leaves an unreadable world alone instead of losing its images', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const driver = createFileDriver(FOLDER);
    vi.spyOn(driver, 'readBytes').mockRejectedValue(Object.assign(new Error('locked'), { code: 'EBUSY' }));
    const { state: loaded } = await createFolderAdapter(driver).load();
    expect(loaded.worlds.map((w) => w.name)).toEqual(['Vazio']);
    vi.restoreAllMocks();
  });

  it('waits for a file another program holds for a moment', async () => {
    const driver = createFileDriver(tmp);
    await driver.write('meta.json', 'old');
    const busy = Object.assign(new Error('locked'), { code: 'EPERM' });
    const rename = vi.spyOn(fs, 'rename').mockRejectedValueOnce(busy).mockRejectedValueOnce(busy);
    await driver.write('meta.json', 'new');
    expect(rename).toHaveBeenCalledTimes(3);
    rename.mockRestore();
    expect(await driver.readText('meta.json')).toBe('new');
  });

  it('keeps the previous version when a write fails', async () => {
    const driver = createFileDriver(tmp);
    await driver.write('meta.json', 'old');
    const rename = vi.spyOn(fs, 'rename').mockRejectedValue(Object.assign(new Error('full'), { code: 'ENOSPC' }));
    await expect(driver.write('meta.json', 'new')).rejects.toThrow('full');
    expect(rename).toHaveBeenCalledTimes(1);
    rename.mockRestore();
    expect(await driver.readText('meta.json')).toBe('old');
    expect(await fs.readdir(tmp)).toEqual(['meta.json']);
  });

  it('refuses paths outside the data folder', async () => {
    const driver = createFileDriver(tmp);
    // Backslashes and drive letters only mean something on Windows.
    const windows = process.platform === 'win32' ? ['C:/Windows/x', '..\\x'] : [];
    for (const bad of ['../x', 'worlds/../../x', '/etc/x', '.', '', ...windows]) {
      expect(() => driver.remove(bad), bad).toThrow(/fora da pasta/);
    }
  });
});
