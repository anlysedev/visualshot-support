export const dynamic = 'force-static';

const faqs = [
  {
    q: 'How do I unlock Pro features?',
    a: 'Tap the upgrade button in the app to access the paywall. Pro unlocks unlimited exports, all device mockups, and removes watermarks.',
  },
  {
    q: 'How do I restore my purchase?',
    a: 'Open VisualShot → Settings → Tap "Restore Purchase". Your purchase is linked to your Apple ID.',
  },
  {
    q: 'What devices are supported?',
    a: 'VisualShot works on iPhone and iPad running iOS 17.0 or later.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes! All purchases are handled by Apple. Request a refund through the App Store within 14 days of purchase.',
  },
];

export default function Page() {
  return (
    <main
      className="min-h-screen flex items-center justify-center p-5"
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
    >
      <div className="bg-white rounded-2xl p-10 max-w-2xl w-full shadow-2xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#667eea' }}>VisualShot</h1>
          <p className="text-zinc-500">Professional Screenshot Editor</p>
        </header>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Need Help?</h2>
          <p className="text-zinc-600 leading-relaxed mb-4">
            We&apos;re here to help! If you have questions, feedback, or need support, please reach out to us.
          </p>
          <a
            href="mailto:support@visualshot.app"
            className="inline-block text-white font-semibold px-7 py-3 rounded-xl transition-transform hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            Contact Support
          </a>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
          {faqs.map((f) => (
            <div key={f.q} className="bg-zinc-50 rounded-xl p-5 mb-4">
              <h3 className="font-semibold mb-2">{f.q}</h3>
              <p className="text-zinc-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Privacy Policy</h2>
          <p className="text-zinc-600 leading-relaxed">
            VisualShot does not collect, store, or transmit any personal data. All processing
            happens locally on your device. Your screenshots never leave your iPhone.
          </p>
        </section>

        <footer className="text-center text-sm text-zinc-400 mt-10">
          <p>© 2025 VisualShot. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
