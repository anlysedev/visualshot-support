import Link from "next/link";
import { Apple } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-ink-900/10 bg-cream-100">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-ink-900/10 bg-ink-900 p-10 text-cream-50 md:p-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="font-serif text-4xl leading-[1.05] tracking-tighter2 md:text-5xl">
                Begin your next
                <br />
                <em className="italic text-accent">deep session.</em>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-cream-50/70">
                Stroved is free to download. Try everything for seven days —
                then choose what suits you.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-cream-50 text-ink-900 hover:bg-cream-100"
            >
              <Apple className="h-4 w-4" />
              Download on the App Store
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-2 text-[17px] font-medium tracking-tightish">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M12 7v5l3.5 2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Stroved
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              A quieter kind of productivity tool. Made by a small team who
              care about craft.
            </p>
          </div>

          <FooterCol
            title="Product"
            links={[
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
              { label: "Changelog", href: "#" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { label: "About", href: "#" },
              { label: "Journal", href: "#" },
              { label: "Press", href: "#" },
              { label: "Contact", href: "mailto:hello@stroved.app" },
            ]}
          />
          <FooterCol
            title="Legal"
            links={[
              { label: "Privacy", href: "#" },
              { label: "Terms", href: "#" },
              { label: "Licenses", href: "#" },
            ]}
          />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-ink-900/10 pt-8 text-xs text-ink-400 md:flex-row md:items-center">
          <p>© {year} Stroved. Crafted with patience.</p>
          <p>Designed in Berlin · Made for people who work deeply.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-[0.22em] text-ink-400">
        {title}
      </h4>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-ink-700 transition-colors hover:text-ink-900"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
