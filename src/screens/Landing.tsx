import { ReactNode } from 'react';
import { ArrowRight, AudioLines, CircleCheck, Flame, Globe, LockOpen, MessagesSquare, Mic, CirclePlay, Route, Star, Volume2 } from 'lucide-react';
import { speak } from '@/lib/speech';

export const Brand = () => <span className="flex items-center gap-4 text-2xl font-extrabold tracking-tight"><span className="grid place-items-center w-12 h-12 rounded-xl bg-[#126cf4] text-white"><AudioLines /></span>VoxAnglia</span>;
const wrap = 'max-w-[88rem] mx-auto px-6 lg:px-[4.8rem]';
const pill = 'inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 font-bold';
const green = `${pill} bg-[#09dfa0] text-[#0b3b36]`;
const big = 'text-4xl md:text-6xl font-black tracking-tight leading-[1.08]';
const Kicker = ({ children }: { children: ReactNode }) => <p className="text-sm font-bold uppercase tracking-widest text-[#126cf4]">{children}</p>;
const Tile = ({ className, children }: { className: string; children: ReactNode }) => <span className={`grid place-items-center w-14 h-14 rounded-2xl shrink-0 ${className}`}>{children}</span>;
const Step = ({ n, on }: { n: string; on: string }) => <span className={`grid place-items-center w-12 h-12 rounded-full border-[3px] font-bold ${on}`}>{n}</span>;
const Float = ({ icon, title, text, className }: { icon: ReactNode; title: string; text: string; className: string }) => <div className={`absolute flex items-center gap-4 rounded-2xl bg-white text-[#202a35] px-5 py-4 shadow-xl ${className}`}>{icon}<span><b className="block">{title}</b><span className="text-sm text-[#526477]">{text}</span></span></div>;
const Row = ({ icon, title, text, end, tint }: { icon: ReactNode; title: string; text: string; end: ReactNode; tint: string }) => <div className="flex items-center gap-3 rounded-2xl border border-[#dfe5ed] p-4 shadow-sm"><Tile className={tint}>{icon}</Tile><span className="flex-1"><b className="block text-sm">{title}</b><span className="text-xs text-[#526477]">{text}</span></span>{end}</div>;
const LEVEL_CARDS = [['A1', 'Débutant'], ['A2', 'Élémentaire'], ['B1', 'Intermédiaire'], ['B2', 'Intermédiaire avancé'], ['C1', 'Avancé'], ['C2', 'Autonome'], ['Expert', 'Maîtrise']];

export default function Landing({ start }: { start: () => void }) {
  return <div className="bg-white text-[#202a35] overflow-x-hidden">
    <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-8`}><Brand />
      <nav className="flex flex-wrap items-center gap-4 md:gap-8 font-semibold"><a href="#methode">La méthode</a><a href="#niveaux">Les niveaux</a>
        <button className={`${pill} bg-[#17283d] text-white`} onClick={start}>Se connecter</button><button className={green} onClick={start}>Apprendre gratuitement</button></nav></header>

    <section className="bg-[#186cf0] text-white"><div className={`${wrap} grid lg:grid-cols-[1.35fr_1fr] gap-12 py-20`}>
      <div className="space-y-8">
        <div className="flex gap-3 text-sm font-bold">{[<><Globe size={20} />Anglais britannique</>, <>A1 → Expert</>].map((c, i) => <span key={i} className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3">{c}</span>)}</div>
        <h1 className="!text-6xl md:!text-8xl !font-black !tracking-tighter leading-[1.02]">Apprends à<br />parler<br /><span className="inline-block rounded-2xl bg-[#103c82] px-5 pb-2">anglais</span><br />sans complexe.</h1>
        <p className="text-xl leading-relaxed">Des premières phrases aux conversations assurées : progresse à ton rythme avec l’anglais parlé au Royaume-Uni.</p>
        <div className="flex flex-wrap gap-4"><button className={green} onClick={start}>Commencer gratuitement <ArrowRight /></button><a className={`${pill} border border-white/40 bg-white/10`} href="#niveaux">Découvrir les niveaux</a></div>
        <div className="flex items-center gap-4"><Tile className="bg-white text-[#126cf4]"><Mic /></Tile><span><b className="block">Écoute · Répète · Progresse</b>Shadowing et reconnaissance vocale intégrés</span></div>
      </div>
      <div className="relative self-center justify-self-center w-full max-w-sm">
        <div className="absolute -inset-16 rounded-full bg-white/10" aria-hidden />
        <div className="relative rotate-3 rounded-[2.5rem] border-[12px] border-[#143c73] bg-white text-[#202a35] p-6 space-y-5">
          <b className="block text-sm tracking-widest">VOXANGLIA</b><div className="h-3 rounded-full bg-[#e8f1ff]"><div className="h-3 w-2/5 rounded-full bg-[#09dfa0]" /></div>
          <div className="flex justify-between items-center"><b className="text-sm text-[#526477]">TON PARCOURS</b><b className="rounded-xl bg-[#126cf4] text-white px-4 py-2">A1</b></div>
          <Row tint="bg-[#e8f1ff] text-[#126cf4]" icon={<Volume2 />} title="At the coffee shop" text="Une conversation du quotidien" end={<CirclePlay />} />
          <Row tint="bg-[#e2faf2] text-[#126cf4]" icon={<Mic />} title="À toi de répéter" text="Entraîne ta prononciation" end={<CircleCheck />} />
          <div className="flex justify-center items-center gap-3"><Step n="✓" on="bg-[#079d72] border-[#079d72] text-white" />····<Step n="2" on="bg-[#126cf4] border-[#126cf4] text-white" />····<Step n="3" on="bg-[#126cf4] border-[#126cf4] text-white" /></div>
        </div>
        <Float className="top-20 -right-28 max-sm:right-0" icon={<Star />} title="7 niveaux" text="jusqu’au niveau Expert" />
        <Float className="-bottom-8 -left-4" icon={<Flame />} title="Un pas par jour" text="et tes progrès s’installent" />
        <span className="absolute -left-24 top-32 text-7xl text-[#09dfa0]" aria-hidden>✳</span>
        <span className="absolute -right-8 bottom-10 text-5xl text-[#ffcc55]" aria-hidden>✦</span>
      </div></div></section>

    <section className={`${wrap} py-24 text-center space-y-6`}><Kicker>Parler anglais, pour de vrai</Kicker><h2 className={big}>Des compétences utiles<br />dans la vie de tous les jours.</h2><p className="text-xl text-[#526477]">Comprends les anglophones, trouve tes mots et ose prendre la parole.</p>
      <div className="grid md:grid-cols-3 gap-7 pt-10 text-left lg:-mx-12">{([
        [<MessagesSquare />, 'bg-[#dbeaff] text-[#126cf4]', 'Un anglais vivant', 'Des expressions naturelles et des situations inspirées de la vie au Royaume-Uni.', <div className="space-y-3 w-full"><p className="w-fit rounded-2xl bg-[#126cf4] text-white font-bold px-5 py-3">Hello!</p><p className="w-fit ml-16 rounded-2xl bg-[#a8f2d9] px-5 py-3">How’s it going?</p></div>],
        [<AudioLines />, 'bg-[#dbf8ee] text-[#079d72]', 'Parle à voix haute', 'Écoute une phrase, répète-la et reçois un retour sur ta prononciation.', <div className="flex items-end justify-center gap-4 w-full">{[14, 30, 18, 42, 28, 36, 14].map((h, i) => <span key={i} className="w-8 bg-[#126cf4]" style={{ height: h }} />)}</div>],
        [<Route />, 'bg-[#e9e2ff] text-[#5636d6]', 'Progresse étape par étape', 'Un parcours guidé, des leçons courtes et tes progrès réunis au même endroit.', <div className="flex justify-center gap-4 w-full"><Step n="✓" on="bg-[#079d72] border-[#079d72] text-white" /><Step n="2" on="border-[#126cf4] text-[#126cf4]" /><Step n="3" on="border-[#c5d3e6] text-[#526477]" /><Step n="4" on="border-[#c5d3e6] text-[#526477]" /></div>],
      ] as const).map(([icon, tint, title, text, demo]) => <article key={title} className="rounded-[2rem] bg-[#f2f5fa] p-10 space-y-6"><Tile className={tint}>{icon}</Tile><h3 className="text-2xl font-extrabold">{title}</h3><p className="text-[#526477] leading-relaxed">{text}</p><div className="flex items-center min-h-[9rem] rounded-3xl bg-white p-5">{demo}</div></article>)}</div></section>

    <section id="niveaux" className="bg-[#f2f5fa] py-24"><div className={`${wrap} grid lg:grid-cols-2 gap-12 items-center`}>
      <div className="space-y-6"><Kicker>Une seule langue, un parcours complet</Kicker><h2 className={big}>Ton anglais.<br />À ton niveau.</h2><p className="text-xl text-[#526477] leading-relaxed">VoxAnglia se consacre à l’anglais britannique. Commence par les bases ou reprends là où tu en es, puis avance jusqu’à une maîtrise experte.</p><button className={`${pill} bg-[#126cf4] text-white`} onClick={start}>Trouver mon niveau <ArrowRight /></button></div>
      <div className="rounded-[2.5rem] bg-white p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-4 border-b pb-6"><span className="text-2xl">GB</span><span className="flex-1"><b className="block text-xl">Anglais britannique</b><span className="text-[#526477]">Un parcours de A1 à Expert</span></span><button aria-label="Écouter un exemple" onClick={() => speak('Hello! Lovely to meet you.')}><Volume2 /></button></div>
        <ol className="grid grid-cols-2 sm:grid-cols-4 gap-4">{LEVEL_CARDS.map(([l, d], i) => <li key={l} className={`rounded-2xl border p-4 ${i ? '' : 'bg-[#186cf0] text-white shadow-lg'}`}><small className="opacity-60">{i ? `0${i + 1}` : '●'}</small><b className={`block text-2xl ${i ? 'text-[#126cf4]' : ''}`}>{l}</b><span className="text-sm font-semibold opacity-80">{d}</span></li>)}</ol>
        <p className="flex gap-3 border-t pt-6 text-[#526477]"><LockOpen />Fais le test de niveau à l’inscription pour commencer au bon endroit.</p></div></div></section>

    <section id="methode" className={`${wrap} py-24 grid lg:grid-cols-2 gap-16 items-center`}>
      <div className="rounded-[2.5rem] bg-[#e8f1ff] p-8 md:p-14"><div className="relative -rotate-3 rounded-3xl bg-white p-8 space-y-5 shadow-xl"><span className="absolute -right-10 bottom-8 text-7xl text-[#5636d6]" aria-hidden>✳</span><Kicker>Ta leçon du jour</Kicker><h3 className="text-3xl font-black">Making plans</h3><p className="rounded-2xl bg-[#f2f5fa] p-5 font-bold">“Are you free this weekend?”</p>
        <div className="flex items-center gap-4"><Tile className="bg-[#e8f1ff] text-[#126cf4] !rounded-full"><Volume2 /></Tile><Tile className="bg-[#079d72] text-white !rounded-full"><Mic /></Tile><b>À toi de parler</b></div>
        <div className="flex justify-center items-center gap-1.5">{[20, 38, 32, 40, 18, 30, 16, 40].map((h, i) => <span key={i} className={`w-2 rounded-full ${i % 2 ? 'bg-[#079d72]' : 'bg-[#126cf4]'}`} style={{ height: h }} />)}</div><p className="text-center text-sm text-[#526477]">Répète la phrase à ton rythme</p></div></div>
      <div className="space-y-6"><Kicker>La méthode VoxAnglia</Kicker><h2 className={big}>Apprendre, c’est aussi oser parler.</h2><p className="text-xl text-[#526477] leading-relaxed">Les leçons te font pratiquer les mots et la grammaire en contexte. Le shadowing t’aide ensuite à travailler l’écoute, le rythme et la prononciation.</p>
        <ul className="space-y-4 font-bold">{['Des voix en anglais britannique', 'Tu enregistres et réécoutes ta voix', 'Tu avances selon ton propre niveau'].map((t) => <li key={t} className="flex gap-4"><CircleCheck />{t}</li>)}</ul>
        <button className="flex gap-3 font-bold text-lg text-[#126cf4]" onClick={start}>Découvrir VoxAnglia <ArrowRight /></button></div></section>

    <section className="bg-[#186cf0] text-white py-16"><div className={`${wrap} flex flex-wrap items-center justify-between gap-8`}><div className="space-y-4"><p className="text-sm font-bold uppercase tracking-widest opacity-70">C’est ton tour</p><h2 className="text-4xl md:text-6xl font-black tracking-tight">Prêt à faire entendre ta voix ?</h2><p className="text-lg">Crée ton compte, passe ton test de niveau et commence ton parcours d’anglais.</p></div><button className={green} onClick={start}>Apprendre gratuitement <ArrowRight /></button></div></section>

    <div className="overflow-hidden py-24 border-b" aria-label="Nouvelle vie, nouvelle langue, nouvelle opportunité"><div className="marquee text-6xl md:text-9xl font-black tracking-tighter" aria-hidden>{[0, 1].map((n) => <span key={n}>{['vie', 'langue', 'opportunité'].map((w) => <span key={w} className="inline-flex items-center gap-8 pr-16"><span><span className="text-[#126cf4]">Nouvelle</span> {w}</span><AudioLines size={64} color="#5636d6" /></span>)}</span>)}</div></div>

    <footer className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-12`}><div className="space-y-4"><Brand /><p className="text-[#526477]">L’anglais britannique, à ta voix et à ton rythme.</p><p className="text-sm text-[#526477]">© 2026 VoxAnglia</p></div><nav className="flex flex-wrap gap-8 font-semibold"><a href="#methode">Notre méthode</a><a href="#niveaux">Niveaux A1–Expert</a><button onClick={start}>Se connecter</button></nav></footer>
  </div>;
}
