import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";

export function CTA() {
  return (
    <section id="cta" className="scroll-mt-24 pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard className="relative overflow-hidden px-6 py-14 text-center md:px-12 md:py-16">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-sky-600/15"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Ready to ship something your clients{" "}
                <span className="gradient-text">brag about</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-slate-400">
                Book a 20-minute call. We’ll map scope, timeline, and the fastest path to a polished
                launch.
              </p>
              <motion.a
                href="mailto:moolyapreetis@gmail.com"
                className="mt-10 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-10 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-500/30"
                whileHover={{ scale: 1.04, boxShadow: "0 24px 60px rgba(139,92,246,0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                Book a call
              </motion.a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
