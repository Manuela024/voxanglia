import { useState } from 'react';
import Landing, { Brand } from '@/screens/Landing';
import { LESSONS, LEVELS, UNITS } from '@/content/catalogue';
import { day, EMPTY, parse, Store, useStore } from '@/lib/store';
import { listEnglishVoices } from '@/lib/speech';
import type { LevelId } from '@/lib/types';
import Onboarding from '@/screens/Onboarding';
import LessonScreen from '@/screens/Lesson';
import { Dictation, Review, Shadowing, Songs } from '@/screens/Practice';

const TABS = ['Accueil', 'Parcours', 'Réviser', 'Shadowing', 'Dictée', 'Chansons', 'Progression', 'Paramètres'] as const;
type Tab = (typeof TABS)[number];
const inLevel = (level: LevelId) => UNITS.filter((u) => u.levelId === level).flatMap((u) => LESSONS.filter((l) => l.unitId === u.id));

function Settings({ store, retest }: { store: Store; retest: () => void }) {
  const { s, patch, set } = store;
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState('');
  const save = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' })); a.download = 'voxanglia-progression.json'; a.click(); };
  return <div className="card"><h1>Paramètres</h1>
    <label className="block">Prénom<input className="field" value={s.name} onChange={(e) => patch({ name: e.target.value })} /></label>
    <label className="block">Niveau<select className="field" value={s.level} onChange={(e) => patch({ level: e.target.value as LevelId })}>{LEVELS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}</select></label>
    <label className="block">Durée quotidienne<select className="field" value={s.minutes} onChange={(e) => patch({ minutes: +e.target.value })}>{[5, 10, 15].map((n) => <option key={n} value={n}>{n} minutes</option>)}</select></label>
    <label className="block">Voix<select className="field" value={s.voice} onChange={(e) => patch({ voice: e.target.value })}><option value="">Britannique par défaut</option>{listEnglishVoices().filter((v) => v.lang === 'en-GB').map((v) => <option key={v.name}>{v.name}</option>)}</select></label>
    <div className="row"><button className="alt" onClick={() => patch({ theme: s.theme === 'dark' ? 'light' : 'dark' })}>{s.theme === 'dark' ? 'Thème clair' : 'Thème sombre'}</button><button className="alt" onClick={retest}>Refaire le test</button><button className="alt" onClick={save}>Exporter</button></div>
    <label className="block">Importer une progression<input type="file" accept=".json" className="field" onChange={async (e) => { const d = parse((await e.target.files?.[0]?.text()) ?? null); if (d) set(d); setMsg(d ? 'Progression importée.' : 'Fichier non reconnu.'); }} /></label><p>{msg}</p>
    <button className="text-red-500 underline" onClick={() => { if (confirm) set(EMPTY); setConfirm(!confirm); }}>{confirm ? 'Confirmer l’effacement définitif' : 'Effacer ma progression'}</button></div>;
}

export default function App() {
  const store = useStore();
  const { s } = store;
  const [started, setStarted] = useState(s.onboarded);
  const [testing, setTesting] = useState(false);
  const [tab, setTab] = useState<Tab>('Accueil');
  const [lessonId, setLessonId] = useState('');
  if (!started) return <Landing start={() => setStarted(true)} />;
  if (!s.onboarded || testing) return <Onboarding store={store} done={() => { setTesting(false); setTab('Accueil'); }} />;
  const lessons = inLevel(s.level);
  const next = lessons.find((l) => !s.lessons[l.id]);
  const done = lessons.filter((l) => s.lessons[l.id]).length;
  const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const xp = Object.values(s.lessons).reduce((t, l) => t + l.xp, 0);
  let streak = 0;
  for (let i = s.days[day()] ? 0 : -1; s.days[day(i)]; i--) streak++;
  const lesson = LESSONS.find((l) => l.id === lessonId);
  const stats = <p className="muted">Niveau {s.level.toUpperCase()} · {xp} XP · {streak} jour(s) de suite · {percent} % du niveau</p>;

  return <div className="md:flex min-h-screen">
    <nav className="md:w-52 p-4 flex md:flex-col gap-2 overflow-x-auto border-b md:border-r" style={{ borderColor: 'var(--line)' }}><Brand />
      {TABS.map((t) => <button key={t} aria-current={t === tab} className={(t === tab ? 'btn' : 'alt') + ' whitespace-nowrap text-left'} onClick={() => { setTab(t); setLessonId(''); }}>{t}</button>)}</nav>
    <main className="flex-1 max-w-3xl p-5 space-y-4">
      {lesson ? <LessonScreen key={lesson.id} lesson={lesson} store={store} close={() => setLessonId('')} />
      : tab === 'Accueil' ? <><h1>Bonjour {s.name}</h1>{stats}<div className="card">{next ? <><h2>{next.title}</h2><p>{next.objective}</p><p className="muted">Objectif du jour : {s.minutes} minutes</p><button className="btn" onClick={() => setLessonId(next.id)}>Reprendre</button></> : <p>Toutes les leçons de ce niveau sont terminées.</p>}</div><progress className="w-full" max={100} value={percent} /><button className="alt" onClick={() => setTab('Réviser')}>Mots à réviser : {Object.values(s.words).filter((w) => w.next <= day()).length}</button></>
      : tab === 'Parcours' ? <><h1>Parcours {s.level.toUpperCase()}</h1>{UNITS.filter((u) => u.levelId === s.level).map((u) => <div key={u.id} className="card"><h2>{u.title}</h2><p className="muted">{u.description}</p>{lessons.filter((l) => l.unitId === u.id).map((l) => <button key={l.id} className="alt block w-full text-left" onClick={() => setLessonId(l.id)}>{l.title} <span className="muted">({s.lessons[l.id] ? 'terminée, à refaire' : l === next ? 'en cours' : 'à venir'})</span></button>)}</div>)}</>
      : tab === 'Réviser' ? <Review store={store} />
      : tab === 'Shadowing' ? <Shadowing key={s.level} store={store} />
      : tab === 'Dictée' ? <Dictation key={s.level} store={store} />
      : tab === 'Chansons' ? <Songs key={s.level} store={store} />
      : tab === 'Progression' ? <><h1>Progression</h1>{stats}<div className="card"><p>{Object.keys(s.lessons).length} leçon(s) terminée(s), {Object.keys(s.words).length} mot(s) appris</p>{(['shadowing', 'dictation', 'songs'] as const).map((k) => { const a = s.attempts.filter((x) => x.kind === k); return <p key={k}>{{ shadowing: 'Shadowing', dictation: 'Dictée', songs: 'Chansons' }[k]} : {a.length} essai(s), meilleur {Math.max(0, ...a.map((x) => x.score))} %</p>; })}</div>
        <div className="card"><h2>30 derniers jours</h2>{Object.entries(s.days).filter(([d]) => d >= day(-29)).sort().reverse().map(([d, v]) => <p key={d}>{d} : {v.ok} réussite(s), {v.ko} erreur(s)</p>)}</div></>
      : <Settings store={store} retest={() => setTesting(true)} />}
    </main></div>;
}
