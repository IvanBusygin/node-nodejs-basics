import fs from 'node:fs/promises';
import path from 'node:path';

const list = async () => {
  const dirPath = path.join(import.meta.dirname, 'files');

  try {
    await fs.access(dirPath);
    const files = await fs.readdir(dirPath);
    console.log('Files in directory:', files);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error('FS operation failed: directory does not exist');
    } else {
      console.error('FS operation failed during reading directory:', err.message);
    }
  }
};

await list();
