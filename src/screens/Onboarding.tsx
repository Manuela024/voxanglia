import { useState } from 'react';
import { TEST_QUESTIONS } from '@/content';
import { LEVELS } from '@/content/catalogue';
import type { LevelId } from '@/lib/types';
import type { Store } from '@/lib/store';

export default function Onboarding({ store, done }: { store: Store; done: () => void }) {
  const [i, setI] = useState(-1);
  const [good, setGood] = useState<Record<string, number>>({});
  const [name, setName] = useState(store.s.name);
  const [level, setLevel] = useState<LevelId | ''>('');
  const q = TEST_QUESTIONS[i];
  // Niveau conseillé : le dernier palier réussi (2/3) sans interruption
  let guess: LevelId = 'a1';
  for (const l of LEVELS) {
    const n = TEST_QUESTIONS.filter((x) => x.level === l.id).length;
    if (n && (good[l.id] ?? 0) / n >= 0.6) guess = l.id; else break;
  }
  return <main className="max-w-lg mx-auto p-5 pt-12"><div className="card">
    {i < 0 ? <><h1>Bienvenue sur VoxAnglia</h1><p className="muted">Quelques questions pour trouver ton niveau.</p><button className="btn" onClick={() => setI(0)}>Commencer le test</button></>
    : q ? <><progress className="w-full" max={TEST_QUESTIONS.length} value={i} /><h2>{q.question}</h2>
      {q.choices.map((c, k) => <button key={q.id + c} className="alt block w-full text-left" onClick={() => { if (k === q.answerIndex) setGood({ ...good, [q.level]: (good[q.level] ?? 0) + 1 }); setI(i + 1); }}>{c}</button>)}</>
    : <><h2>Niveau estimé : {LEVELS.find((l) => l.id === guess)?.label}</h2>
      <label className="block">Ton prénom<input className="field" value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label className="block">Niveau de départ<select className="field" value={level || guess} onChange={(e) => setLevel(e.target.value as LevelId)}>{LEVELS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}</select></label>
      <button className="btn" disabled={!name.trim()} onClick={() => { store.patch({ name: name.trim(), level: level || guess, onboarded: true }); done(); }}>Voir mon parcours</button></>}
  </div></main>;
}
