import { useEffect, useState } from 'react';
import type { LevelId } from './types';
export interface State {
  name: string; level: LevelId; minutes: number; theme: 'light' | 'dark'; voice: string; onboarded: boolean;
  lessons: Record<string, { at: string; xp: number }>;
  words: Record<string, { mastery: number; next: string; count: number }>;
  days: Record<string, { ok: number; ko: number }>;
  attempts: { kind: 'shadowing' | 'dictation' | 'songs'; item: string; score: number; at: string }[];
}
export const EMPTY: State = { name: '', level: 'a1', minutes: 10, theme: 'light', voice: '', onboarded: false, lessons: {}, words: {}, days: {}, attempts: [] };
const KEY = 'voxanglia';
export const day = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('en-CA'); };
export function parse(raw: string | null): State | null {
  try { const d = JSON.parse(raw ?? ''); return d && d.lessons && d.words && d.days && Array.isArray(d.attempts) ? { ...EMPTY, ...d } : null; } catch { return null; }
}
export function useStore() {
  const [s, set] = useState<State>(() => parse(localStorage.getItem(KEY)) ?? EMPTY);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(s)); document.documentElement.classList.toggle('dark', s.theme === 'dark'); }, [s]);
  const tick = (p: State, ok: boolean) => { const d = p.days[day()] ?? { ok: 0, ko: 0 }; return { ...p.days, [day()]: { ok: d.ok + +ok, ko: d.ko + +!ok } }; };
  return {
    s, set,
    patch: (v: Partial<State>) => set((p) => ({ ...p, ...v })),
    answer: (ok: boolean) => set((p) => ({ ...p, days: tick(p, ok) })),
    review: (id: string, ok: boolean) => set((p) => {
      const w = p.words[id] ?? { mastery: 0, next: day(), count: 0 };
      const mastery = Math.max(0, Math.min(5, w.mastery + (ok ? 1 : -1)));
      return { ...p, days: tick(p, ok), words: { ...p.words, [id]: { mastery, count: w.count + 1, next: day(ok ? [1, 1, 2, 4, 7, 14][mastery] : 0) } } };
    }),
    attempt: (kind: State['attempts'][number]['kind'], item: string, score: number) =>
      set((p) => ({ ...p, days: tick(p, score >= 80), attempts: [...p.attempts, { kind, item, score, at: day() }] })),
    finish: (id: string, words: string[], xp: number) => set((p) => {
      const next = { ...p.words };
      words.forEach((w) => { next[w] ??= { mastery: 0, next: day(1), count: 0 }; });
      return { ...p, words: next, lessons: { ...p.lessons, [id]: { at: day(), xp: Math.max(xp, p.lessons[id]?.xp ?? 0) } } };
    }),
  };
}
export type Store = ReturnType<typeof useStore>;
