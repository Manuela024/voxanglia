import { useRef, useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { RecognitionSession, speak, speechSupported, startRecognition, startRecording, RecordingSession } from '@/lib/speech';
import { wordMatchScore } from '@/lib/learning';

export function Listen({ text, voice, rate = 0.9 }: { text: string; voice: string; rate?: number }) {
  if (!speechSupported()) return <span className="muted">Audio indisponible dans ce navigateur.</span>;
  return <button className="alt" aria-label="Écouter" onClick={() => speak(text, { voiceName: voice, rate })}><Volume2 size={18} /></button>;
}
export function Record({ text, onScore }: { text: string; onScore: (n: number) => void }) {
  const [on, setOn] = useState(false);
  const [out, setOut] = useState('');
  const rec = useRef<RecognitionSession | null>(null);
  const [url, setUrl] = useState('');
  const tape = useRef<Promise<RecordingSession | null>>();
  const save = async () => { const b = await (await tape.current)?.stop(); tape.current = undefined; if (b) setUrl(URL.createObjectURL(b)); };
  const start = () => {
    setUrl('');
    tape.current = startRecording();
    setOut('');
    rec.current = startRecognition((t) => { const n = wordMatchScore(text, t); setOut(`Entendu : « ${t} ». Mots reconnus : ${n} %`); onScore(n); },
      (m) => { setOut(m); setOn(false); }, () => { setOn(false); save(); });
    if (!rec.current) save();
    setOn(!!rec.current);
  };
  return <div className="row">
    <button className="alt row" onClick={on ? () => rec.current?.stop() : start}>{on ? <Square size={16} /> : <Mic size={16} />}{on ? 'Arrêter' : 'Parler'}</button>
    <span className="muted" aria-live="polite">{out}</span>
    {url && <audio controls src={url} aria-label="Ta voix" />}
  </div>;
}
