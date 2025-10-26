import fs from 'node:fs/promises';
import path from 'node:path';

const remove = async () => {
  const filePath = path.join(import.meta.dirname, 'files', 'fileToRemove.txt');

  try {
    await fs.access(filePath);
    await fs.unlink(filePath);
    console.log('File deleted successfully');
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error('FS operation failed: file does not exist');
    } else {
      console.error('FS operation failed during file removal:', err.message);
    }
  }
};

await remove();
