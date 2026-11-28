import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const limits: DossierCaps = {
  text_max_bytes: 163_840,
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1_000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

mkdirSync(output, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  const source = new URL('./' + folder + '/', import.meta.url);
  cpSync(source, resolve(output, folder), { recursive: true });
}
const dossier = buildDossier(output, limits);
writeFileSync(resolve(output, 'dossier.json'), dossier);
