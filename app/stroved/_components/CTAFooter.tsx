'use client';

import { motion } from 'framer-motion';

export default function CTAFooter() {
  return (
    <section className="relative px-6 py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(800px circle at 50% 0%, #4F8CFF 0%, transparent 60%), radial-gradient(900px circle at 50% 100%, #A26BFA 0%, transparent 60%)',
        }}
      />
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-6xl font-bold tracking-tight text-ink"
        >
          Start moving with intent.
        </motion.h2>
        <p className="mt-5 text-lg text-zinc-600">
          Download Stroved free on the App Store. No ads. No tracking. Just movement.
        </p>
        <motion.a
          href="#"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-ink text-white px-8 py-4 text-base font-semibold shadow-[0_20px_40px_-12px_rgba(15,23,42,0.4)] hover:scale-[1.02] transition-transform"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M16.365 12.84c-.022-2.27 1.85-3.36 1.934-3.412-1.054-1.54-2.696-1.75-3.28-1.775-1.4-.142-2.73.825-3.443.825-.71 0-1.808-.804-2.973-.78-1.532.022-2.944.89-3.732 2.262-1.59 2.755-.407 6.83 1.142 9.067.757 1.094 1.66 2.323 2.846 2.28 1.143-.046 1.575-.74 2.957-.74 1.38 0 1.77.74 2.974.717 1.227-.022 2.005-1.116 2.756-2.218.87-1.273 1.227-2.51 1.247-2.575-.027-.012-2.391-.918-2.413-3.642zM13.92 6.04c.63-.764 1.054-1.823.937-2.88-.906.036-2.005.604-2.655 1.37-.583.677-1.094 1.757-.956 2.793 1.012.077 2.045-.514 2.674-1.283z" />
          </svg>
          Download for iPhone
        </motion.a>
        <p className="mt-6 text-sm text-zinc-400">stroved.com · Made with ♥</p>
      </div>
    </section>
  );
}
