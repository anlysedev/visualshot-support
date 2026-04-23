import {
  Timer,
  Waves,
  BarChart3,
  Moon,
  Sparkles,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: Timer,
    title: "Sessions that feel right",
    body: "Pomodoro, 52/17, custom intervals, and free-form deep work — each with gentle starts and graceful chimes.",
  },
  {
    icon: Waves,
    title: "Ambient, not aggressive",
    body: "A curated library of high-fidelity scenes: rain on stone, a quiet café, low brass, slow static. Mix and save your own.",
  },
  {
    icon: BarChart3,
    title: "Thoughtful insights",
    body: "See where your focus went this week. No streak guilt, no dark patterns — just honest data, quietly presented.",
  },
  {
    icon: Moon,
    title: "Focus Mode, properly done",
    body: "Stroved ties into system Focus, silences notifications, and returns your phone to you when you're done.",
  },
  {
    icon: Sparkles,
    title: "Widgets & Live Activities",
    body: "Your timer on the Lock Screen, in the Dynamic Island, on the Home Screen — always one glance away.",
  },
  {
    icon: Lock,
    title: "Private by design",
    body: "No account required. Data stays on your device, syncs over iCloud, and never touches our servers.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative border-t border-ink-900/5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-ink-400">
            Features
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tighter2 text-ink-900 md:text-6xl">
            Every detail considered.
            <br />
            <em className="italic text-ink-700">Nothing wasted.</em>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-500">
            Stroved is shaped by a single rule: if a pixel, sound, or tap
            doesn&apos;t help you focus, it doesn&apos;t belong.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink-900/10 bg-ink-900/10 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative flex flex-col bg-cream-50 p-8 transition-colors hover:bg-white"
            >
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 bg-white text-ink-700 transition-colors group-hover:border-accent/40 group-hover:text-accent">
                <f.icon className="h-4 w-4" />
              </div>
              <h3 className="font-serif text-2xl tracking-tightish text-ink-900">
                {f.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
