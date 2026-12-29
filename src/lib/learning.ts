import type { Level, LevelId } from './types';

export const LEVELS: Level[] = [
  { id: 'a1', label: 'A1', description: 'Débutant — présentations, nombres, situations simples', sortOrder: 1 },
  { id: 'a2', label: 'A2', description: 'Élémentaire — habitudes, passé courant, projets', sortOrder: 2 },
  { id: 'b1', label: 'B1', description: 'Intermédiaire — récits, opinions, voyages', sortOrder: 3 },
  { id: 'b2', label: 'B2', description: 'Avancé — arguments, nuances, professionnel', sortOrder: 4 },
  { id: 'c1', label: 'C1', description: 'Autonome — discours structurés, registres variés', sortOrder: 5 },
  { id: 'c2', label: 'C2', description: 'Maîtrise — compréhension fine, style complexe', sortOrder: 6 },
  { id: 'expert', label: 'Expert', description: 'Niveau propre à VoxAnglia — registres spécialisés et nuances culturelles', sortOrder: 7 },
];

export function levelLabel(id: LevelId): string {
  return LEVELS.find((l) => l.id === id)?.label ?? id.toUpperCase();
}

export function levelDescription(id: LevelId): string {
  return LEVELS.find((l) => l.id === id)?.description ?? '';
}

export function nextLevel(id: LevelId): LevelId {
  const idx = LEVELS.findIndex((l) => l.id === id);
  return LEVELS[Math.min(idx + 1, LEVELS.length - 1)].id;
}

export function normalizeEnglish(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.,!?;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function wordMatchScore(expected: string, given: string): number {
  const e = normalizeEnglish(expected).split(' ').filter(Boolean);
  const g = normalizeEnglish(given).split(' ').filter(Boolean);
  if (e.length === 0) return 0;
  const pool = [...g];
  let matched = 0;
  for (const w of e) {
    const i = pool.indexOf(w);
    if (i !== -1) {
      matched++;
      pool.splice(i, 1);
    }
  }
  return Math.round((matched / e.length) * 100);
}

export function isCloseEnough(expected: string, given: string, threshold = 80): boolean {
  return wordMatchScore(expected, given) >= threshold;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function streakFromSessions(sessions: { day: string }[]): number {
  const days = new Set(sessions.map((s) => s.day));
  let streak = 0;
  const d = new Date();
  for (;;) {
    const iso = d.toISOString().slice(0, 10);
    if (days.has(iso)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else if (streak === 0 && iso === todayISO()) {
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
