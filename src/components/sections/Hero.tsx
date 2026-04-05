import { motion } from "framer-motion";

const floatVariants = {
  animate: (i: number) => ({
    y: [0, -12, 0],
    rotate: [0, i % 2 === 0 ? 2 : -2, 0],
    transition: {
      duration: 5 + i * 0.5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] overflow-hidden pt-24 pb-20 sm:pt-28 md:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 mesh-gradient animate-mesh" aria-hidden />
      <div
        className="pointer-events-none absolute -left-1/4 top-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-1/4 bottom-1/4 h-[380px] w-[380px] rounded-full bg-sky-600/15 blur-[100px]"
        aria-hidden
      />

      {/* Floating UI chips */}
      <motion.div
        custom={0}
        variants={floatVariants}
        animate="animate"
        className="pointer-events-none absolute left-[8%] top-[28%] hidden rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 backdrop-blur-md lg:block"
        style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
      >
        <span className="text-emerald-400">●</span> Deploy live
      </motion.div>
      <motion.div
        custom={1}
        variants={floatVariants}
        animate="animate"
        className="pointer-events-none absolute right-[10%] top-[36%] hidden rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 backdrop-blur-md lg:block"
        style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
      >
        Lighthouse 98
      </motion.div>
      <motion.div
        custom={2}
        variants={floatVariants}
        animate="animate"
        className="pointer-events-none absolute bottom-[32%] left-[12%] hidden h-16 w-28 rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-transparent backdrop-blur-md md:block"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for new projects
          </motion.p>
          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.08]"
          >
            Ship web experiences that{" "}
            <span className="gradient-text">convert and scale</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Premium React builds, performance-first delivery, and design systems your clients will
            feel confident selling behind.
          </p>
          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.45 }}
          >
            <motion.a
              href="#cta"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-violet-500 to-sky-500 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 sm:w-auto"
              whileHover={{ scale: 1.03, boxShadow: "0 20px 50px rgba(139,92,246,0.35)" }}
              whileTap={{ scale: 0.98 }}
            >
              Start your project
            </motion.a>
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-8 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:w-auto"
            >
              View recent work
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
