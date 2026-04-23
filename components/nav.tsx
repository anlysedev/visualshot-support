import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-900/5 bg-cream-50/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-[17px] font-medium tracking-tightish"
        >
          <Logo className="h-5 w-5" />
          <span>Stroved</span>
        </Link>

        <ul className="hidden items-center gap-8 text-[14px] text-ink-500 md:flex">
          <li>
            <Link href="#features" className="transition-colors hover:text-ink-900">
              Features
            </Link>
          </li>
          <li>
            <Link href="#pricing" className="transition-colors hover:text-ink-900">
              Pricing
            </Link>
          </li>
          <li>
            <Link href="#faq" className="transition-colors hover:text-ink-900">
              FAQ
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" className="hidden sm:inline-flex">
            Sign in
          </Button>
          <Button size="sm">Download</Button>
        </div>
      </nav>
    </header>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 7v5l3.5 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
