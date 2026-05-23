import FeatureGrid from './_components/FeatureGrid';
import CTAFooter from './_components/CTAFooter';
import VideoPlayer from './_components/VideoPlayer';
import Hero3DClient from './_components/Hero3DClient';

export const metadata = { title: 'Stroved — Move with intent' };

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <section className="relative grid md:grid-cols-2 gap-6 px-6 pt-16 pb-12 md:pt-24 md:pb-24 max-w-7xl mx-auto items-center">
        <div className="relative z-10">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 mb-5">
            The mindful movement app
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.02]">
            Move with{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg,#4F8CFF 0%,#A26BFA 50%,#FF8BD1 100%)' }}
            >
              intent.
            </span>
          </h1>
          <p className="mt-6 text-lg text-zinc-600 leading-relaxed max-w-md">
            Stroved is the quietest fitness app you&apos;ll ever use. Track every stride, see your
            patterns, and build a habit that actually sticks.
          </p>
          <div className="mt-9 flex gap-3 items-center">
            <a
              href="#"
              className="rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold shadow hover:scale-[1.02] transition-transform"
            >
              Download for iPhone
            </a>
            <a
              href="#video"
              className="rounded-full bg-white text-ink px-6 py-3 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50"
            >
              Watch the film
            </a>
          </div>
        </div>
        <div className="relative h-[440px] md:h-[640px]">
          <Hero3DClient />
        </div>
      </section>

      <section id="video" className="px-6 py-20 bg-white">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-3">30 seconds</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            See Stroved in motion.
          </h2>
        </div>
        <VideoPlayer src="/videos/stroved-30s.mp4" poster="/videos/stroved-poster.jpg" />
      </section>

      <FeatureGrid />
      <CTAFooter />
    </main>
  );
}
