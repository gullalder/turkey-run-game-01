import { cpSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const pictures = readdirSync(join(repository, 'screenshots')).filter(name => !name.startsWith('.'));
if (pictures.length < 3 || pictures.length > 4) throw new Error('Supply 3 or 4 real browser screenshots.');
for (const name of pictures) {
  if (statSync(join(repository, 'screenshots', name)).size > 262144) throw new Error('Screenshot exceeds 256 KiB: ' + name);
}
mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(repository, folder), join(destination, folder), { recursive: true });
}
writeFileSync(join(destination, 'dossier.json'), buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}));
