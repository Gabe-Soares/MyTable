import fs from 'node:fs/promises';
import path from 'node:path';

// ---------------------------------------------------------------------------
// File access for the renderer, confined to the data folder. The layout of
// what gets written lives in core's persistence/worldFolder.js; this is only
// its Node driver, reached over IPC (see main.js).
// ---------------------------------------------------------------------------

const TMP_SUFFIX = '.mytable-tmp';

// Windows refuses to replace a file that another program has open. Antivirus,
// search indexing and OneDrive do that for a moment to files just written, so
// wait for them (about 3 s in all) before calling it a failure.
const BUSY = new Set(['EPERM', 'EACCES', 'EBUSY']);
const RETRY_DELAYS_MS = [10, 25, 50, 100, 200, 400, 800, 1400];

async function replaceFile(from, to) {
  for (const delay of RETRY_DELAYS_MS) {
    try {
      return await fs.rename(from, to);
    } catch (e) {
      if (!BUSY.has(e.code)) throw e;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  return fs.rename(from, to);
}

export function createFileDriver(baseDir) {
  const root = path.resolve(baseDir);
  let counter = 0;

  function resolve(relative) {
    const full = path.resolve(root, String(relative));
    if (!full.startsWith(root + path.sep)) throw new Error(`Caminho fora da pasta de dados: ${relative}`);
    return full;
  }

  const nullIfMissing = (e) => {
    if (e.code === 'ENOENT') return null;
    throw e;
  };

  return {
    readText: (file) => fs.readFile(resolve(file), 'utf-8').catch(nullIfMissing),
    readBytes: (file) => fs.readFile(resolve(file)).catch(nullIfMissing),

    // Written aside, flushed and renamed, so a crash, a power cut or a USB
    // stick pulled out mid-write leaves the previous version, not half a file.
    async write(file, data) {
      const target = resolve(file);
      const tmp = `${target}.${process.pid}-${counter++}${TMP_SUFFIX}`;
      await fs.mkdir(path.dirname(target), { recursive: true });
      try {
        await fs.writeFile(tmp, data, { flush: true });
        await replaceFile(tmp, target);
      } catch (e) {
        await fs.rm(tmp, { force: true }).catch(() => {});
        throw e;
      }
    },

    async list(dir) {
      const entries = await fs.readdir(resolve(dir), { withFileTypes: true }).catch(nullIfMissing);
      return (entries || []).map((e) => ({ name: e.name, isDirectory: e.isDirectory() }));
    },

    remove: (file) => fs.rm(resolve(file), { recursive: true, force: true }),
  };
}
