import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Enough to start a lasting habit of deep work.",
    features: [
      "Pomodoro & custom timers",
      "3 ambient scenes",
      "Daily session stats",
      "iCloud sync",
    ],
    cta: "Get Stroved",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "$4.99",
    period: "per month",
    description: "For daily focus — unlock the full experience.",
    features: [
      "Unlimited timers & presets",
      "Full library of 40+ ambient scenes",
      "Advanced insights & trends",
      "Lock Screen widgets & Live Activities",
      "Mac companion app",
      "Priority support",
    ],
    cta: "Start 7-day trial",
    variant: "primary" as const,
    featured: true,
  },
  {
    name: "Lifetime",
    price: "$79",
    period: "one-time",
    description: "Pay once. Keep Stroved for good.",
    features: [
      "Everything in Pro, forever",
      "All future updates",
      "Founding member badge",
      "No subscription, ever",
    ],
    cta: "Buy lifetime",
    variant: "outline" as const,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-ink-900/5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-ink-400">
            Pricing
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tighter2 text-ink-900 md:text-6xl">
            Simple, like the app.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-500">
            Try everything for seven days. Keep a plan that fits how you work,
            or own Stroved outright — whichever feels right.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-3xl border p-8 transition-shadow",
                tier.featured
                  ? "border-ink-900 bg-ink-900 text-cream-50 shadow-lift"
                  : "border-ink-900/10 bg-cream-50 hover:shadow-soft",
              )}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink-900">
                  Most popular
                </span>
              )}

              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl tracking-tightish">
                  {tier.name}
                </h3>
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-serif text-5xl tracking-tighter2">
                  {tier.price}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    tier.featured ? "text-cream-50/60" : "text-ink-400",
                  )}
                >
                  {tier.period}
                </span>
              </div>

              <p
                className={cn(
                  "mt-3 text-[15px] leading-relaxed",
                  tier.featured ? "text-cream-50/75" : "text-ink-500",
                )}
              >
                {tier.description}
              </p>

              <ul className="mt-8 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px]">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        tier.featured ? "text-accent" : "text-ink-700",
                      )}
                    />
                    <span
                      className={tier.featured ? "text-cream-50/90" : "text-ink-700"}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  size="md"
                  variant={tier.variant}
                  className={cn(
                    "w-full",
                    tier.featured &&
                      "bg-cream-50 text-ink-900 hover:bg-cream-100",
                  )}
                >
                  {tier.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
