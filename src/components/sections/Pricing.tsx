import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeading } from "../ui/SectionHeading";

const tiers = [
  {
    name: "Starter",
    price: "$2.5k",
    period: "from",
    description: "Single high-impact landing or marketing page.",
    features: ["1 week turnaround", "Responsive + motion", "Form + analytics hookup"],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$6.5k",
    period: "from",
    description: "Multi-section site or light product UI with integrations.",
    features: ["Design system setup", "Up to 6 sections", "Automation & CRM wiring", "2 revision rounds"],
    cta: "Most popular",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "Custom",
    period: "",
    description: "Ongoing product work, dashboards, or multi-brand rollouts.",
    features: ["Dedicated weekly capacity", "Component library", "Performance audits", "Slack support"],
    cta: "Book a call",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent tiers"
          subtitle="Pick a lane that matches scope — we’ll refine details on a short call."
        />
        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={tier.highlighted ? "lg:-mt-2 lg:mb-2" : ""}
            >
              <GlassCard
                className={`relative flex h-full flex-col p-6 md:p-8 ${
                  tier.highlighted
                    ? "border-violet-500/40 bg-gradient-to-b from-violet-500/10 to-white/[0.04] shadow-[0_0_60px_-12px_rgba(139,92,246,0.45)] ring-1 ring-violet-500/30"
                    : ""
                }`}
                hover={!tier.highlighted}
              >
                {tier.highlighted ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    Best value
                  </span>
                ) : null}
                <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
                <p className="mt-2 text-sm text-slate-400">{tier.description}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight text-white">{tier.price}</span>
                  {tier.period ? (
                    <span className="text-sm text-slate-500">{tier.period}</span>
                  ) : null}
                </div>
                <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-slate-300">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-0.5 text-emerald-400" aria-hidden>
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <motion.a
                  href="#cta"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full py-3 text-sm font-semibold transition-[filter] hover:brightness-110 ${
                    tier.highlighted
                      ? "bg-gradient-to-r from-violet-500 to-sky-500 text-white shadow-lg shadow-violet-500/25"
                      : "border border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1]"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {tier.cta}
                </motion.a>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
