import FeatureGrid from './_components/FeatureGrid';
import CTAFooter from './_components/CTAFooter';
import VideoPlayer from './_components/VideoPlayer';
import Hero3DClient from './_components/Hero3DClient';
import { landing, brand } from '@/lib/content';

export const metadata = { title: landing.pageTitle };

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <section className="relative grid md:grid-cols-2 gap-6 px-6 pt-16 pb-12 md:pt-24 md:pb-24 max-w-7xl mx-auto items-center">
        <div className="relative z-10">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 mb-5">
            {landing.heroEyebrow}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.02]">
            {landing.heroHeadlineParts[0]}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg,${brand.colors.accent1} 0%,${brand.colors.accent2} 50%,${brand.colors.accent3} 100%)`,
              }}
            >
              {landing.heroHeadlineParts[1]}
            </span>
          </h1>
          <p className="mt-6 text-lg text-zinc-600 leading-relaxed max-w-md">
            {landing.heroBody}
          </p>
          <div className="mt-9 flex gap-3 items-center">
            <a
              href="#"
              className="rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold shadow hover:scale-[1.02] transition-transform"
            >
              {landing.primaryCta}
            </a>
            <a
              href="#video"
              className="rounded-full bg-white text-ink px-6 py-3 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50"
            >
              {landing.secondaryCta}
            </a>
          </div>
        </div>
        <div className="relative h-[440px] md:h-[640px]">
          <Hero3DClient />
        </div>
      </section>

      <section id="video" className="px-6 py-20 bg-white">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-3">
            {landing.videoEyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            {landing.videoHeadline}
          </h2>
        </div>
        <VideoPlayer src="/videos/stroved-30s.mp4" />
      </section>

      <FeatureGrid />
      <CTAFooter />
    </main>
  );
}
