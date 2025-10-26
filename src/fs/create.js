import fs from 'node:fs/promises';
import path from 'node:path';

const create = async () => {
  const fileContent = 'I am fresh and young';
  const filePath = path.join(import.meta.dirname, 'files', 'fresh.txt');

  try {
    await fs.access(filePath);
    console.error('FS operation failed: file already exists');
    return;
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('Unexpected FS error:', error.message);
      return;
    }
  }

  try {
    await fs.writeFile(filePath, fileContent, 'utf8');
    console.log('File created successfully');
  } catch (error) {
    console.error('Failed to write file:', error.message);
  }
};

await create();
