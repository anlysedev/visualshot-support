'use client';

import { motion } from 'framer-motion';
import { featureCards, landing } from '@/lib/content';

export default function FeatureGrid() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-3">{landing.featuresEyebrow}</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
          {landing.featuresHeadline}
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {featureCards.map((f, i) => (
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
