import {createReadStream} from 'node:fs';
import {pipeline} from 'node:stream/promises';
import path from 'node:path';

const read = async () => {
  const filePath = path.join(import.meta.dirname, 'files', 'fileToRead.txt');

  try {
    await pipeline(
      createReadStream(filePath, {encoding: 'utf-8'}),
      process.stdout
    );
  } catch (err) {
    console.error('Error reading file:', err.message);
  }
};

await read();
