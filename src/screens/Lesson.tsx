import { useMemo, useState } from 'react';
import type { Exercise, Lesson } from '@/lib/types';
import type { Store } from '@/lib/store';
import { normalizeEnglish as norm } from '@/lib/learning';
import { Listen } from '@/components/Speak';

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function Question({ ex, voice, onDone }: { ex: Exercise; voice: string; onDone: (ok: boolean) => void }) {
  const p = ex.payload;
  const [text, setText] = useState('');
  const [picked, setPicked] = useState<number[]>([]);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [ok, setOk] = useState<boolean | null>(null);
  const options = useMemo(() => p.type === 'match' ? shuffle(p.pairs.map((x) => x.french)) : [], [p]);
  const check = () => {
    if (p.type === 'match') return setOk(p.pairs.every((x) => pairs[x.english] === x.french));
    const given = p.type === 'order' ? picked.map((k) => p.words[k]).join(' ') : text;
    const accepted = [p.answer, ...('alternatives' in p ? p.alternatives ?? [] : [])];
    setOk(accepted.some((a) => norm(a) === norm(given)));
  };
  return <div className="card">
    <h2>{ex.prompt}</h2>
    {p.type !== 'match' && p.type !== 'order' && (ex.type === 'listen' ? <Listen text={p.answer} voice={voice} /> : <p>{p.sentence}</p>)}
    {p.type === 'match' && p.pairs.map((x) => <label key={x.english} className="row">{x.english}
      <select className="field" onChange={(e) => setPairs({ ...pairs, [x.english]: e.target.value })}><option value="">Choisir</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>)}
    {p.type === 'choice' ? <div className="row">{p.choices.map((c) => <button key={c} className={text === c ? 'btn' : 'alt'} onClick={() => setText(c)}>{c}</button>)}</div>
    : p.type === 'order' ? <><p className="field min-h-[2.75rem]">{picked.map((k) => p.words[k]).join(' ')}</p><div className="row">{p.words.map((w, k) => <button key={k} className="alt" disabled={picked.includes(k)} onClick={() => setPicked([...picked, k])}>{w}</button>)}<button className="underline" onClick={() => setPicked([])}>Effacer</button></div></>
    : p.type !== 'match' && <input className="field" aria-label="Ta réponse" value={text} onChange={(e) => setText(e.target.value)} />}
    {ok === null ? <button className="btn" onClick={check}>Vérifier</button> : <div aria-live="polite" className="space-y-2">
      <p className={ok ? 'ok font-semibold' : 'text-red-500 font-semibold'}>{ok ? 'Bonne réponse.' : `Réponse attendue : ${p.type === 'match' ? p.pairs.map((x) => `${x.english} = ${x.french}`).join(', ') : p.answer}`}</p>
      {ex.explanation && <p className="muted">{ex.explanation}</p>}
      <button className="btn" onClick={() => onDone(ok)}>Continuer</button></div>}
  </div>;
}

export default function LessonScreen({ lesson, store, close }: { lesson: Lesson; store: Store; close: () => void }) {
  const [i, setI] = useState(-1);
  const [good, setGood] = useState(0);
  const ex = lesson.exercises[i];
  const { voice } = store.s;
  return <div className="space-y-4">
    <button className="underline" onClick={close}>Retour au parcours</button>
    <h1>{lesson.title}</h1><p className="muted">{lesson.objective}</p>
    {i < 0 ? <>
      <div className="card"><h2>Vocabulaire</h2>{lesson.words.map((w) => <div key={w.id} className="row"><Listen text={w.english} voice={voice} /><b>{w.english}</b>{w.french}<span className="muted w-full">{w.example} {w.exampleFr}</span></div>)}</div>
      <div className="card"><h2>Dialogue</h2>{lesson.dialogues.map((d) => <div key={d.id} className="row"><Listen text={d.english} voice={voice} /><span><b>{d.speaker} : </b>{d.english}<br /><span className="muted">{d.french}</span></span></div>)}{lesson.note && <p className="muted">{lesson.note}</p>}</div>
      <button className="btn" onClick={() => setI(0)}>Passer aux exercices</button></>
    : ex ? <><progress className="w-full" max={lesson.exercises.length} value={i} /><Question key={ex.id} ex={ex} voice={voice} onDone={(ok) => {
        store.answer(ok); const total = good + +ok; setGood(total);
        if (i + 1 === lesson.exercises.length) store.finish(lesson.id, lesson.words.map((w) => w.id), total * 10);
        setI(i + 1); }} /></>
    : <div className="card"><h2>{good} / {lesson.exercises.length} réponses justes</h2><p>{lesson.summary}</p><div className="row"><button className="btn" onClick={close}>Continuer</button><button className="alt" onClick={() => { setGood(0); setI(-1); }}>Recommencer</button></div></div>}
  </div>;
}
