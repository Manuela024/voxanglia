import { useEffect, useState } from 'react';
import { DICTATION_SENTENCES, LESSONS, SONGS, UNITS } from '@/content/catalogue';
import { day, Store } from '@/lib/store';
import { speak, stopSpeaking } from '@/lib/speech';
import { wordMatchScore } from '@/lib/learning';
import { Listen, Record } from '@/components/Speak';

const levelLessons = (level: string) => LESSONS.filter((l) => UNITS.find((u) => u.id === l.unitId)?.levelId === level);
const best = (s: Store['s'], item: string) => Math.max(0, ...s.attempts.filter((a) => a.item === item).map((a) => a.score));

export function Shadowing({ store }: { store: Store }) {
  const list = levelLessons(store.s.level).filter((l) => l.dialogues.length);
  const [id, setId] = useState(list[0]?.id);
  const [pause, setPause] = useState(5);
  const [at, setAt] = useState(-1);
  const [count, setCount] = useState(0);
  const [fr, setFr] = useState(true);
  const [playing, setPlaying] = useState(false);
  const lines = list.find((l) => l.id === id)?.dialogues ?? [];
  useEffect(() => {
    if (!playing) return;
    let timer = 0, live = true, left = pause;
    const line = lines[at];
    if (!line) { setPlaying(false); setAt(-1); return; }
    speak(line.english, { voiceName: store.s.voice, rate: store.s.level === 'a1' ? 0.75 : 0.95, onEnd: () => {
      if (!live) return;
      setCount(left);
      timer = window.setInterval(() => { setCount(--left); if (left <= 0) { clearInterval(timer); setAt((n) => n + 1); } }, 1000);
    } });
    return () => { live = false; clearInterval(timer); setCount(0); stopSpeaking(); };
  }, [playing, at, id, pause]);
  if (!list.length) return <p>Aucun dialogue pour ce niveau.</p>;
  return <div className="space-y-4"><h1>Shadowing</h1>
    <select className="field" value={id} onChange={(e) => { setId(e.target.value); setPlaying(false); setAt(-1); }}>{list.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select>
    <div className="row">
      <button className="btn" onClick={() => { if (!playing && at < 0) setAt(0); setPlaying(!playing); }}>{playing ? 'Arrêter' : at < 0 ? 'Lire' : 'Reprendre'}</button>
      <label>Pause <select className="alt" value={pause} onChange={(e) => setPause(+e.target.value)}>{[3, 5, 8].map((n) => <option key={n} value={n}>{n} s</option>)}</select></label>
      <label><input type="checkbox" checked={fr} onChange={() => setFr(!fr)} /> Traduction</label>
      <b aria-live="polite">{count > 0 && `À toi : ${count} s`}</b>
    </div>
    {lines.map((d, i) => <div key={d.id} className="card" style={i === at ? { borderColor: 'var(--blue)' } : undefined}>
      <div className="row"><span className="text-3xl" aria-hidden>{d.speaker === lines[0].speaker ? '👩🏾' : '👨🏽'}</span><Listen text={d.english} voice={store.s.voice} /><span><b>{d.speaker} : </b>{d.english}</span></div>
      {fr && <p className="muted">{d.french}</p>}
      <Record text={d.english} onScore={(n) => store.attempt('shadowing', d.id, n)} />
      <p className="muted">{store.s.attempts.filter((a) => a.item === d.id).length} essai(s), meilleur : {best(store.s, d.id)} %</p></div>)}
    <p className="muted">Le score compare les mots reconnus. Il ne certifie ni la prononciation ni l’accent.</p></div>;
}

export function Dictation({ store }: { store: Store }) {
  const list = DICTATION_SENTENCES.filter((d) => d.levelId === store.s.level);
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [rate, setRate] = useState(0.8);
  const d = list[i % list.length];
  if (!d) return <p>Aucune dictée pour ce niveau.</p>;
  return <div className="space-y-4"><h1>Dictée</h1><div className="card">
    <div className="row"><Listen text={d.sentence} voice={store.s.voice} rate={rate} /><label className="row">Vitesse <input type="range" min={0.5} max={1.2} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} /></label></div>
    {d.hint && <p className="muted">{d.hint}</p>}
    <textarea className="field" aria-label="Ta réponse" value={text} onChange={(e) => setText(e.target.value)} />
    {score === null ? <button className="btn" disabled={!text.trim()} onClick={() => { const n = wordMatchScore(d.sentence, text); setScore(n); store.attempt('dictation', d.id, n); }}>Corriger</button>
    : <div aria-live="polite"><p>Attendu : <b>{d.sentence}</b></p><p>Ta réponse : {text}</p><p className="ok">Correspondance : {score} %</p></div>}
    <div className="row"><button className="alt" onClick={() => setScore(null)}>Réessayer</button><button className="alt" onClick={() => { setI(i + 1); setText(''); setScore(null); }}>Phrase suivante</button></div></div></div>;
}

export function Songs({ store }: { store: Store }) {
  const list = SONGS.filter((x) => x.levelId === store.s.level);
  const [id, setId] = useState(list[0]?.id);
  const [lyrics, setLyrics] = useState('');
  const [i, setI] = useState(0);
  const song = list.find((x) => x.id === id);
  const lines = lyrics.split('\n').filter((l) => l.trim());
  if (!song) return <p>Aucune chanson pour ce niveau.</p>;
  return <div className="space-y-4"><h1>Chansons</h1>
    <select className="field" value={id} onChange={(e) => { setId(e.target.value); setLyrics(''); setI(0); }}>{list.map((x) => <option key={x.id} value={x.id}>{x.title} ({x.artist})</option>)}</select>
    <div className="card"><p>{song.goal}</p><a className="underline" target="_blank" rel="noreferrer" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(song.title + ' ' + song.artist)}`}>Écouter la version chantée sur YouTube</a>
      <textarea className="field" rows={4} placeholder="Colle ici les paroles (non enregistrées)" value={lyrics} onChange={(e) => { setLyrics(e.target.value); setI(0); }} />
      {lines[i] && <><h2>{lines[i]}</h2><Record key={i} text={lines[i]} onScore={(n) => store.attempt('songs', song.id, n)} />
        <button className="alt" disabled={i + 1 >= lines.length} onClick={() => setI(i + 1)}>Ligne suivante</button></>}
      <p className="muted">Le score porte sur les mots, pas sur la justesse musicale.</p></div></div>;
}

export function Review({ store }: { store: Store }) {
  const learned = LESSONS.flatMap((l) => l.words).filter((w) => store.s.words[w.id]);
  const due = learned.filter((w) => store.s.words[w.id].next <= day()).sort((a, b) => store.s.words[a.id].mastery - store.s.words[b.id].mastery);
  const [show, setShow] = useState(false);
  const [q, setQ] = useState('');
  const w = due[0];
  return <div className="space-y-4"><h1>Réviser</h1>
    {w ? <div className="card text-center"><h2>{w.english}</h2><Listen text={w.english} voice={store.s.voice} />
      {show ? <><p>{w.french}</p><p className="muted">{w.example} {w.exampleFr}</p><div className="row justify-center">{[false, true].map((ok) => <button key={String(ok)} className={ok ? 'btn' : 'alt'} onClick={() => { store.review(w.id, ok); setShow(false); }}>{ok ? 'Je savais' : 'À revoir'}</button>)}</div></>
      : <button className="btn block mx-auto" onClick={() => setShow(true)}>Voir la traduction</button>}<p className="muted">{due.length} mot(s) à réviser</p></div>
    : <p className="card">Aucun mot à réviser aujourd’hui. Termine une leçon pour en ajouter.</p>}
    <input className="field" placeholder="Chercher un mot appris (anglais ou français)" value={q} onChange={(e) => setQ(e.target.value)} />
    {learned.filter((x) => (x.english + ' ' + x.french).toLowerCase().includes(q.toLowerCase())).map((x) => <div key={x.id} className="row"><Listen text={x.english} voice={store.s.voice} /><b>{x.english}</b>{x.french}<span className="muted">maîtrise {store.s.words[x.id].mastery}/5, prochaine : {store.s.words[x.id].next}</span></div>)}</div>;
}
