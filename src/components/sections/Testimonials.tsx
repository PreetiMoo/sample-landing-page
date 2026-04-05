import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeading } from "../ui/SectionHeading";

const testimonials = [
  {
    quote:
      "Shipped a landing page that actually moved our trial signups. The motion and polish made us look 10x bigger.",
    name: "Sarah Chen",
    role: "Head of Growth, Pulse",
  },
  {
    quote:
      "Clear process, fast iterations, and the codebase was a joy to hand to our internal team.",
    name: "Marcus Webb",
    role: "CTO, Vertex Labs",
  },
  {
    quote:
      "Our SaaS dashboard finally feels cohesive. Accessibility and performance were nailed without drama.",
    name: "Elena Ruiz",
    role: "Product Lead, Helio",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Social proof"
          title="Loved by operators"
          subtitle="Teams hire for output — and stay for how painless the build feels."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard className="flex h-full flex-col p-6 md:p-7">
                <p className="flex-1 text-sm leading-relaxed text-slate-300">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/40 to-sky-500/30 text-sm font-semibold text-white">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
