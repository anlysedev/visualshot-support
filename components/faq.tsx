"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Which devices does Stroved support?",
    a: "Stroved runs on iPhone and iPad with iOS 17 or later, and on Apple Silicon Macs. Your settings, sessions, and ambient mixes sync across all of them through iCloud.",
  },
  {
    q: "Do I need an account?",
    a: "No. Stroved works offline and without any account. Sync is handled entirely through your private iCloud — we never see your data.",
  },
  {
    q: "What's included in the free version?",
    a: "The core timer experience: Pomodoro and custom intervals, three ambient scenes, daily session stats, and iCloud sync. You can use Stroved this way forever.",
  },
  {
    q: "How does the 7-day trial work?",
    a: "You can try Pro for seven days, free. Cancel any time in the App Store — you won't be charged if you decide it isn't for you.",
  },
  {
    q: "Is Lifetime really forever?",
    a: "Yes. One payment unlocks every current and future feature of Stroved Pro. No subscription, no upsells, no expiry.",
  },
  {
    q: "How do I get a refund?",
    a: "All purchases go through Apple, so refunds are handled there. Write to us at hello@stroved.app and we'll help you file the request.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative border-t border-ink-900/5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-ink-400">
            FAQ
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tighter2 text-ink-900 md:text-5xl">
            Questions, answered.
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-ink-500">
            Can&apos;t find what you&apos;re looking for? Write to us at{" "}
            <a
              href="mailto:hello@stroved.app"
              className="underline decoration-ink-900/20 underline-offset-4 hover:decoration-ink-900"
            >
              hello@stroved.app
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
            {faqs.map((item, i) => (
              <FAQItem key={item.q} {...item} defaultOpen={i === 0} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  q,
  a,
  defaultOpen = false,
}: {
  q: string;
  a: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <li>
      <button
        className="flex w-full items-start justify-between gap-6 py-6 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-serif text-xl tracking-tightish text-ink-900 md:text-2xl">
          {q}
        </span>
        <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-900/15 text-ink-700">
          {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-out",
          open ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl text-[15px] leading-relaxed text-ink-500">
            {a}
          </p>
        </div>
      </div>
    </li>
  );
}
