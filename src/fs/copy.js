import fs from 'node:fs/promises';
import path from 'node:path';

const srcFolder = path.join(import.meta.dirname, 'files');
const destFolder = path.join(import.meta.dirname, 'files_copy');

const ensureSourceExists = async (folder) => {
  try {
    await fs.access(folder);
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new Error('FS operation failed: source folder does not exist');
    }
    throw err;
  }
};

const ensureDestinationAbsent = async (folder) => {
  try {
    await fs.access(folder);
    throw new Error('FS operation failed: destination folder already exists');
  } catch (err) {
    if (err.code !== 'ENOENT') {
      throw err;
    }
  }
};

const copyRecursive = async (src, dest) => {
  await fs.mkdir(dest);
  const entries = await fs.readdir(src, {withFileTypes: true});

  await Promise.all(entries.map(async (entry) => {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      await copyRecursive(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }));
};

const copy = async () => {
  try {
    await ensureSourceExists(srcFolder);
    await ensureDestinationAbsent(destFolder);
    await copyRecursive(srcFolder, destFolder);
    console.log('Folder copied successfully');
  } catch (err) {
    console.error('Copy failed:', err.message);
  }
};

await copy();
