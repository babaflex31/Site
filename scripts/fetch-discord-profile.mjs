import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const profilePath = resolve(root, 'apps/web/src/config/profile.ts');
const outputPath = resolve(root, 'apps/web/public/discord-profile.json');

const source = await readFile(profilePath, 'utf8');
const match = source.match(/discordUserId:\s*['"](\d{17,20})['"]/);

if (!match) {
  throw new Error('Could not read discordUserId from apps/web/src/config/profile.ts');
}

const userId = match[1];
const snapshot = {
  userId,
  bannerHash: null,
  bannerColor: null,
  source: 'fallback',
};

function normalizeColor(value) {
  if (typeof value === 'string' && /^#?[0-9a-fA-F]{6}$/.test(value)) {
    return value.startsWith('#') ? value : '#' + value;
  }

  if (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 0xffffff) {
    return '#' + Math.floor(value).toString(16).padStart(6, '0');
  }

  return null;
}

try {
  const response = await fetch('https://dcdn.dstn.to/profile/' + encodeURIComponent(userId), {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(6000),
  });

  if (!response.ok) {
    throw new Error('Profile source returned HTTP ' + response.status);
  }

  const payload = await response.json();
  const user = payload?.user ?? {};
  const bannerHash = typeof user.banner === 'string' &&
    /^[a-zA-Z0-9_-]{8,128}$/.test(user.banner)
    ? user.banner
    : null;

  snapshot.bannerHash = bannerHash;
  snapshot.bannerColor = normalizeColor(user.banner_color) ?? normalizeColor(user.accent_color);
  snapshot.source = 'dcdn.dstn.to';
} catch (error) {
  // A profile banner is optional. Do not fail the actual website build if the
  // third-party profile endpoint is temporarily unavailable.
  console.warn('[discord-profile] Could not fetch banner metadata:', String(error));
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');

if (snapshot.bannerHash) {
  console.log('[discord-profile] Discord banner metadata prepared.');
} else {
  console.log('[discord-profile] No banner metadata available; using the profile cover fallback.');
}
