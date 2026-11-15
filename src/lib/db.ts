import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

export function createDb(url = process.env.TURSO_DATABASE_URL ?? 'file:./data/ember.db', authToken = process.env.TURSO_AUTH_TOKEN) {
  if (url.startsWith('file:')) {
    const dir = dirname(url.slice('file:'.length));
    if (dir && dir !== '.') {
      try {
        mkdirSync(dir, { recursive: true });
      } catch {
        // Let the client report the real error if the directory cannot be made.
      }
    }
  }
  const client = createClient({ url, authToken });
  return drizzle(client, { schema });
}
export type Db = ReturnType<typeof createDb>;
export const db = createDb();
