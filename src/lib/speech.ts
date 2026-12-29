// Voice and microphone helpers. All features degrade gracefully when the
// browser does not support them.

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function recognitionSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    ((window as any).SpeechRecognition !== undefined ||
      (window as any).webkitSpeechRecognition !== undefined)
  );
}

export function getBritishVoice(preferredName?: string | null): SpeechSynthesisVoice | null {
  if (!speechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (preferredName) {
    const preferred = voices.find((v) => v.name === preferredName);
    if (preferred) return preferred;
  }
  const british = voices.filter((v) => v.lang === 'en-GB');
  if (british.length > 0) return british[0];
  const en = voices.filter((v) => v.lang.startsWith('en'));
  return en[0] ?? voices[0] ?? null;
}

export function listEnglishVoices(): SpeechSynthesisVoice[] {
  if (!speechSupported()) return [];
  return window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
}

export interface SpeakOptions {
  rate?: number;
  voiceName?: string | null;
  onEnd?: () => void;
  onStart?: () => void;
}

export function speak(text: string, options: SpeakOptions = {}): void {
  if (!speechSupported()) {
    options.onEnd?.();
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-GB';
  utter.rate = options.rate ?? 1;
  const voice = getBritishVoice(options.voiceName);
  if (voice) utter.voice = voice;
  utter.onstart = () => options.onStart?.();
  utter.onend = () => options.onEnd?.();
  utter.onerror = () => options.onEnd?.();
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

export function stopSpeaking(): void {
  if (speechSupported()) window.speechSynthesis.cancel();
}

// ---- Speech recognition ----

export interface RecognitionSession {
  start: () => void;
  stop: () => void;
}

export function startRecognition(
  onResult: (transcript: string) => void,
  onError: (message: string) => void,
  onEnd?: () => void,
): RecognitionSession | null {
  const Ctor = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
  if (!Ctor) {
    onError("La reconnaissance vocale n'est pas disponible dans ce navigateur.");
    return null;
  }
  const rec = new Ctor();
  rec.lang = 'en-GB';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (event: any) => {
    const transcript = event.results?.[0]?.[0]?.transcript ?? '';
    onResult(transcript);
  };
  rec.onerror = (event: any) => {
    onError('Erreur de microphone : ' + (event?.error ?? 'inconnue'));
  };
  rec.onend = () => onEnd?.();
  try {
    rec.start();
  } catch {
    onError('Impossible de démarrer le microphone.');
    return null;
  }
  return {
    start: () => {
      try {
        rec.start();
      } catch {
        // already started
      }
    },
    stop: () => {
      try {
        rec.stop();
      } catch {
        // already stopped
      }
    },
  };
}

// ---- Microphone recording (for songs) ----

export interface RecordingSession {
  stop: () => Promise<Blob | null>;
}

export async function startRecording(): Promise<RecordingSession | null> {
  if (!navigator.mediaDevices?.getUserMedia) return null;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks: Blob[] = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.start();
    return {
      stop: () =>
        new Promise((resolve) => {
          recorder.onstop = () => {
            stream.getTracks().forEach((t) => t.stop());
            resolve(new Blob(chunks, { type: 'audio/webm' }));
          };
          recorder.stop();
        }),
    };
  } catch {
    return null;
  }
}
