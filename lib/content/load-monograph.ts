import 'server-only';
import { cache } from 'react';
import fs from 'node:fs/promises';
import path from 'node:path';
import { buildMonograph } from './pipeline';
import type { Monograph } from './types';

const SOURCE_PATH = path.join(process.cwd(), 'content', 'magis-linh-dao-i-nha.md');

export const loadMonograph = cache(async (): Promise<Monograph> => {
  const raw = await fs.readFile(SOURCE_PATH, 'utf8');
  return buildMonograph(raw);
});
