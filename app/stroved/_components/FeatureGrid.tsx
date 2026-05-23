'use client';

import { motion } from 'framer-motion';

const features = [
  {
    title: 'Track every stride',
    body: 'Live activity tracking that runs in the background — no battery drain, no fuss. Just open the app to see your day take shape.',
    accent: 'from-[#4F8CFF] to-[#A26BFA]',
  },
  {
    title: 'See your patterns',
    body: 'Weekly insights that turn raw numbers into a story. Discover when you move best and how to do more of it.',
    accent: 'from-[#A26BFA] to-[#FF8BD1]',
  },
  {
    title: 'Build the habit',
    body: 'Streaks, gentle reminders, and milestones that compound. Stroved keeps you going when motivation dips.',
    accent: 'from-[#FF8BD1] to-[#FF8BD1]',
  },
];

export default function FeatureGrid() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-3">Why Stroved</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
          Built for the way you already move.
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white rounded-3xl p-7 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.1)] ring-1 ring-zinc-100"
          >
            <div
              className={`h-12 w-12 rounded-2xl mb-6 bg-gradient-to-br ${f.accent}`}
              aria-hidden
            />
            <h3 className="text-xl font-semibold text-ink mb-2">{f.title}</h3>
            <p className="text-zinc-600 leading-relaxed">{f.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
