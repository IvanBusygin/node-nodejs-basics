import fs from 'node:fs/promises';
import path from 'node:path';

const rename = async () => {
  const wrongFilePath = path.join(import.meta.dirname, 'files', 'wrongFilename.txt');
  const properFilePath = path.join(import.meta.dirname, 'files', 'properFilename.md');

  try {
    await fs.access(wrongFilePath);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error('FS operation failed: wrongFilename.txt does not exist');
      return;
    }
    console.error('Unexpected error during source file check:', err.message);
    return;
  }

  try {
    await fs.access(properFilePath);
    console.error('FS operation failed: properFilename.md already exists');
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error('Unexpected error during target file check:', err.message);
      return;
    }
  }

  try {
    await fs.rename(wrongFilePath, properFilePath);
    console.log('File renamed successfully');
  } catch (err) {
    console.error('FS operation failed during renaming:', err.message);
  }
};

await rename();
