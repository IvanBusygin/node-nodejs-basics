import fs from 'node:fs/promises';
import path from 'node:path';

const read = async () => {
  const filePath = path.join(import.meta.dirname, 'files', 'fileToRead.txt');

  try {
    await fs.access(filePath);
    const content = await fs.readFile(filePath, 'utf-8');
    console.log(content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error('FS operation failed: file does not exist');
    } else {
      console.error('FS operation failed during reading file:', err.message);
    }
  }
};

await read();
