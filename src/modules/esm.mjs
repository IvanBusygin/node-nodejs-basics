import path from 'node:path';
import fs from 'node:fs/promises';
import {release, version} from 'node:os';
import {createServer as createServerHttp} from 'node:http';
import './files/c.js';

let unknownObject;

const selectedFile = Math.random() > 0.5 ? 'a.json' : 'b.json';
const selectedPath = path.join(import.meta.dirname, 'files', selectedFile);
const data = await fs.readFile(selectedPath, 'utf-8');
unknownObject = JSON.parse(data);

console.log(`Release ${release()}`);
console.log(`Version ${version()}`);
console.log(`Path segment separator is "${path.sep}"`);

console.log(`Path to current file is ${import.meta.filename}`);
console.log(`Path to current directory is ${import.meta.dirname}`);

const myServer = createServerHttp((_, res) => {
  res.end('Request accepted');
});

const PORT = 3000;

console.log(unknownObject);

myServer.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
  console.log('To terminate it, use Ctrl+C combination');
});

export {
  unknownObject,
  myServer,
};
