// クレート履歴: 見つけた曲をlocalStorageに貯める
import type { SearchResult } from './types';

export interface CrateItem {
  title: string;
  artist: string;
  url: string;
  thumb: string;
  platform: string;
  savedAt: number;
}

const KEY = 'ayp-trackid-crate';
const MAX = 100;

export function loadCrate(): CrateItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter(
      (i) => i && typeof i.url === 'string' && /^https?:\/\//i.test(i.url)
    );
  } catch {
    return [];
  }
}

function save(items: CrateItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX)));
  } catch {}
}

export function addToCrate(items: CrateItem[], r: SearchResult): CrateItem[] {
  const next = [
    { title: r.title, artist: r.artist, url: r.url, thumb: r.thumb, platform: r.platform, savedAt: Date.now() },
    ...items.filter((i) => i.url !== r.url),
  ].slice(0, MAX);
  save(next);
  return next;
}

export function removeFromCrate(items: CrateItem[], url: string): CrateItem[] {
  const next = items.filter((i) => i.url !== url);
  save(next);
  return next;
}

export function crateAsText(items: CrateItem[]): string {
  return items.map((i) => `${i.artist} - ${i.title}\n${i.url}`).join('\n\n');
}
