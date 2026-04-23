import { Button } from "@/components/ui/button";
import { Apple, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(200,161,92,0.12),transparent_70%)]" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-20 pb-24 md:pt-28 md:pb-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/60 px-3 py-1 text-xs font-medium tracking-wide text-ink-500 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Now on iPhone, iPad & Mac
          </div>

          <h1 className="text-balance font-serif text-[52px] leading-[1.02] tracking-tighter2 text-ink-900 sm:text-[64px] md:text-[80px]">
            A focus timer,
            <br />
            <em className="italic text-ink-700">carefully made</em>.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-ink-500">
            Stroved is a premium focus timer built for people who take their
            attention seriously. Clean sessions, quiet ambience, and a single
            place to return — over and over — to deep work.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button size="lg">
              <Apple className="h-4 w-4" />
              Download on the App Store
            </Button>
            <Button size="lg" variant="outline">
              <Play className="h-4 w-4" />
              Watch the film
            </Button>
          </div>

          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-ink-900/10 pt-8">
            <Metric value="4.9" label="App Store rating" />
            <Metric value="150k+" label="Focus sessions" />
            <Metric value="40+" label="Ambient scenes" />
          </dl>
        </div>

        <div className="lg:col-span-5">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-serif text-3xl tracking-tight text-ink-900">{value}</dt>
      <dd className="mt-1 text-xs uppercase tracking-wider text-ink-400">
        {label}
      </dd>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(200,161,92,0.18),transparent)]" />

      <div className="relative aspect-[9/19] overflow-hidden rounded-[44px] border border-ink-900/10 bg-gradient-to-b from-cream-100 to-cream-200 p-3 shadow-lift">
        <div className="relative flex h-full w-full flex-col rounded-[32px] bg-cream-50">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink-900/90" />

          <div className="flex items-center justify-between px-6 pt-3 text-[11px] text-ink-500">
            <span>9:41</span>
            <span>Stroved</span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center px-6">
            <TimerRing />
            <p className="mt-6 text-center font-serif text-2xl tracking-tightish text-ink-900">
              Deep Work
            </p>
            <p className="mt-1 text-center text-xs text-ink-400">
              Session · 1 of 3
            </p>
          </div>

          <div className="mb-5 flex items-center justify-center gap-3 px-6">
            <CircleButton label="Pause" />
            <CircleButton label="Stop" dark />
            <CircleButton label="Skip" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimerRing() {
  const r = 88;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative flex items-center justify-center">
      <svg width="220" height="220" viewBox="0 0 220 220" className="soft-pulse">
        <circle
          cx="110"
          cy="110"
          r={r}
          stroke="rgba(11,11,12,0.06)"
          strokeWidth="6"
          fill="none"
        />
        <circle
          cx="110"
          cy="110"
          r={r}
          stroke="#C8A15C"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * 0.32}
          transform="rotate(-90 110 110)"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-serif text-5xl tracking-tighter2 text-ink-900">
          24:13
        </span>
        <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-400">
          remaining
        </span>
      </div>
    </div>
  );
}

function CircleButton({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <div
      className={
        "flex h-11 w-11 items-center justify-center rounded-full text-[10px] tracking-wider " +
        (dark
          ? "bg-ink-900 text-cream-50"
          : "border border-ink-900/10 bg-white text-ink-500")
      }
    >
      {label}
    </div>
  );
}
