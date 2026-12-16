import { useEffect, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Heart,
  MapPin,
  Sparkles,
} from 'lucide-react';

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const eventStart = new Date(2026, 11, 20, 11, 0, 0);
const eventEnd = new Date(2026, 11, 20, 14, 0, 0);
const venue = 'Sir Wilfrid Laurier Recreation Centre';
const confettiColors = ['#60a5fa', '#f472b6', '#fbbf24', '#a78bfa', '#34d399'];
const confettiPieces = Array.from({ length: 80 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 8) * 0.11}s`,
  duration: `${2.8 + (index % 5) * 0.2}s`,
  size: `${6 + (index % 4) * 2}px`,
  color: confettiColors[index % confettiColors.length],
  shape: index % 3 === 0 ? 'circle' : 'rectangle',
  drift: `${((index * 19) % 100) - 50}px`,
}));
const celebrationParticles = Array.from({ length: 54 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 61 + 9) % 100}%`,
  delay: `${(index % 9) * 24}ms`,
  size: `${14 + (index % 4) * 6}px`,
  symbol: index % 5 === 0 ? '✦' : '✧',
}));
const calendarUrl = new URL('https://calendar.google.com/calendar/render');
calendarUrl.search = new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Gender Reveal Celebration - Akshara & Ashish',
  dates: '20261220T110000/20261220T140000',
  details: 'Please arrive on time—fun games start at 11:00 AM, followed by lunch. Join us for a special gender reveal celebration with Akshara & Ashish!',
  location: venue,
}).toString();
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;

function getTimeLeft(): Countdown {
  const difference = Math.max(0, eventStart.getTime() - Date.now());
  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
}

export default function GenderRevealInvite() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [guess, setGuess] = useState<'girl' | 'boy' | null>(null);
  const [celebration, setCelebration] = useState<{ team: 'girl' | 'boy'; key: number } | null>(null);

  const handlePrediction = (team: 'girl' | 'boy') => {
    setGuess(team);
    setCelebration((current) => ({
      team,
      key: (current?.key ?? 0) + 1,
    }));
  };

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    const originalTitle = document.title;
    document.title = "Akshara & Ashish's Gender Reveal Invitation";
    return () => {
      window.clearInterval(timer);
      document.title = originalTitle;
    };
  }, []);

  const eventHasPassed = Date.now() >= eventEnd.getTime();
  const countdownLabel = eventHasPassed
    ? 'We loved celebrating with you!'
    : Date.now() >= eventStart.getTime()
      ? 'The celebration is underway!'
      : 'Counting down to the big reveal';

  return (
    <main className="invite-page min-h-screen overflow-hidden px-4 pb-14 sm:px-6">
      <div className="invite-confetti" aria-hidden="true">
        {confettiPieces.map((piece) => (
          <span
            className={`invite-confetti-piece invite-confetti-${piece.shape}`}
            key={piece.id}
            style={{
              '--confetti-left': piece.left,
              '--confetti-delay': piece.delay,
              '--confetti-duration': piece.duration,
              '--confetti-size': piece.size,
              '--confetti-color': piece.color,
              '--confetti-drift': piece.drift,
            } as CSSProperties}
          />
        ))}
      </div>
      {celebration && (
        <div
          key={celebration.key}
          className={`invite-celebration invite-celebration-${celebration.team}`}
          aria-hidden="true"
        >
          <span className="invite-celebration-glow" />
          <span className="invite-celebration-ring" />
          <span className="invite-celebration-ring invite-celebration-ring-late" />
          {celebrationParticles.map((particle) => (
            <span
              className="invite-celebration-sparkle"
              key={particle.id}
              style={{
                '--sparkle-left': particle.left,
                '--sparkle-top': particle.top,
                '--sparkle-delay': particle.delay,
                '--sparkle-size': particle.size,
              } as CSSProperties}
            >
              {particle.symbol}
            </span>
          ))}
        </div>
      )}

      <section className="relative mx-auto max-w-3xl px-2 pb-2 pt-10 text-center sm:pt-12">
        <div className="mb-4 flex justify-center gap-4 text-4xl" aria-hidden="true">
          <span>🩵</span><span>🎀</span>
        </div>
        <p className="invite-kicker text-xs font-bold uppercase tracking-[0.25em]">With love, we invite you to celebrate</p>
        <h1 className="invite-title mt-3 text-4xl font-extrabold leading-tight sm:text-6xl">
          Akshara &amp; Ashish's
          <span className="invite-script mt-1 block text-3xl font-normal sm:text-4xl">Gender Reveal Celebration</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
          A little bundle of joy is on the way! Join us as we discover whether a sweet baby boy or a beautiful baby girl is joining our family.
        </p>
        <p className="invite-accent mx-auto mt-3 max-w-lg text-sm font-semibold leading-6">
          There will be fun, food, laughter, surprises—and plenty of guessing. We can’t wait to celebrate with you!
        </p>
      </section>

      <section className="invite-countdown mx-auto mt-8 max-w-xl rounded-3xl border bg-white/80 p-5 shadow-sm sm:p-6" aria-label="Event countdown">
        <p className="invite-section-label mb-4 text-center text-[0.7rem] font-bold uppercase tracking-[0.17em]">{countdownLabel}</p>
        {!eventHasPassed && (
          <div className="grid grid-cols-4 gap-2.5 text-center sm:gap-4">
            {([
              ['Days', timeLeft.days],
              ['Hours', timeLeft.hours],
              ['Minutes', timeLeft.minutes],
              ['Seconds', timeLeft.seconds],
            ] as const).map(([label, value], index) => (
              <div className={`invite-time invite-time-${index} rounded-2xl border px-1 py-3 sm:py-4`} key={label}>
                <span className="block text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</span>
                <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-wide sm:text-xs">{label}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="invite-details relative mx-auto mt-6 max-w-xl overflow-hidden rounded-[1.75rem] p-6 text-white shadow-xl sm:p-8">
        <div className="invite-orb" aria-hidden="true" />
        <h2 className="relative mb-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-200">
          <Sparkles className="h-4 w-4" /> Celebration Details
        </h2>
        <div className="relative space-y-5">
          <div className="flex items-start gap-3">
            <span className="invite-icon invite-icon-blue"><CalendarDays className="h-5 w-5" /></span>
            <div><p className="invite-meta">Date</p><p className="font-semibold">Sunday, December 20, 2026</p></div>
          </div>
          <div className="flex items-start gap-3">
            <span className="invite-icon invite-icon-pink"><Clock3 className="h-5 w-5" /></span>
            <div>
              <p className="invite-meta">Time</p>
              <p className="font-semibold">11:00 AM – 2:00 PM</p>
              <p className="mt-1 max-w-sm text-sm leading-5 text-slate-300">Please arrive on time—fun games start at 11:00 AM, followed by lunch.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="invite-icon invite-icon-gold"><MapPin className="h-5 w-5" /></span>
            <div><p className="invite-meta">Venue</p><p className="font-semibold leading-6">{venue}</p></div>
          </div>
        </div>
        <div className="relative mt-7 grid gap-3 sm:grid-cols-2">
          <a className="invite-action invite-action-light" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin className="h-4 w-4" /> Get Directions <ArrowUpRight className="h-4 w-4" />
          </a>
          <a className="invite-action invite-action-glass" href={calendarUrl.toString()} target="_blank" rel="noopener noreferrer">
            <CalendarDays className="h-4 w-4" /> Add to Calendar <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="invite-card relative mx-auto mt-6 max-w-xl rounded-3xl border p-6 text-center shadow-sm sm:p-8">
        <h2 className="invite-card-title flex items-center justify-center gap-2 text-lg font-bold">
          <Sparkles className="invite-accent-icon h-5 w-5" /> Cast Your Prediction!
        </h2>
        <p className="mt-1 text-sm text-slate-500">Team Boy or Team Girl? Make your guess!</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" aria-pressed={guess === 'boy'} onClick={() => handlePrediction('boy')} className={`invite-guess invite-guess-boy ${guess === 'boy' ? 'is-selected' : ''}`}>
            <span className="block text-3xl" aria-hidden="true">🩵</span>
            <span className="mt-2 block font-bold">Team Boy</span>
            {guess === 'boy' && <span className="invite-vote-check"><Sparkles className="h-3.5 w-3.5" /><Check className="h-4 w-4" /> Your pick!<Sparkles className="h-3.5 w-3.5" /></span>}
          </button>
          <button type="button" aria-pressed={guess === 'girl'} onClick={() => handlePrediction('girl')} className={`invite-guess invite-guess-girl ${guess === 'girl' ? 'is-selected' : ''}`}>
            <span className="block text-3xl" aria-hidden="true">🎀</span>
            <span className="mt-2 block font-bold">Team Girl</span>
            {guess === 'girl' && <span className="invite-vote-check"><Sparkles className="h-3.5 w-3.5" /><Check className="h-4 w-4" /> Your pick!<Sparkles className="h-3.5 w-3.5" /></span>}
          </button>
        </div>
        <p className="mt-4 text-xs text-slate-500" aria-live="polite">{guess ? `You picked Team ${guess === 'girl' ? 'Girl' : 'Boy'} — see you there!` : 'These predictions are just for fun, and your choice stays on this page.'}</p>
      </section>

      <section className="invite-card mx-auto mt-6 max-w-xl rounded-3xl border p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <p className="invite-dress-pill inline-block rounded-full px-4 py-2 text-[0.68rem] font-bold uppercase tracking-wider">✨ Dress code: Pick your team! ✨</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
            The parents-to-be will be dressed in <strong className="text-slate-800">shades of white</strong>. Choose your team’s color—blue or pink—in soft, dreamy pastels!
          </p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="invite-team invite-team-boy rounded-2xl border p-4">
            <p className="font-bold">🩵 Team Boy</p><p className="mt-1 text-xs">Powder blue · dusty blue · baby blue</p>
          </div>
          <div className="invite-team invite-team-girl rounded-2xl border p-4">
            <p className="font-bold">🎀 Team Girl</p><p className="mt-1 text-xs">Blush pink · dusty rose · soft mauve</p>
          </div>
        </div>
      </section>

      <footer className="mx-auto mt-9 max-w-xl px-5 text-center">
        <Heart className="invite-footer-heart mx-auto h-5 w-5" fill="currentColor" />
        <p className="mx-auto mt-3 max-w-md text-sm font-semibold leading-6 text-slate-700">Come dressed in your team colors, bring your best guess, and get ready for a joyful celebration!</p>
        <p className="mt-3 text-xs text-slate-500">We can’t wait to celebrate this special moment with you.</p>
        <p className="mt-4 text-sm text-slate-500">With love,</p>
        <p className="invite-signoff mt-1 text-2xl font-semibold sm:text-3xl">Akshara &amp; Ashish</p>
      </footer>
    </main>
  );
}


