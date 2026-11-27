import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
const root = resolve(import.meta.dirname, 'game');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
createServer(async (request, response) => {
  const path = resolve(root, '.' + decodeURIComponent((request.url ?? '/').split('?')[0] === '/' ? '/index.html' : request.url!.split('?')[0]));
  if (!path.startsWith(root + '/')) { response.writeHead(403).end(); return; }
  try { response.setHeader('Content-Type', types[extname(path)] ?? 'application/octet-stream'); response.end(await readFile(path)); }
  catch { response.writeHead(404).end('Not found'); }
}).listen(8080, '127.0.0.1', () => console.log('Turkey Run: http://127.0.0.1:8080'));
