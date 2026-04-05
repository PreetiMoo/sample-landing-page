import { motion } from "framer-motion";

const brands = ["Northwind", "Pulse", "Vertex", "Aperture", "Helio", "Catalyst"];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export function TrustedBy() {
  return (
    <section id="trusted" className="border-y border-white/[0.06] bg-[#050810]/80 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Trusted by teams shipping fast
        </p>
        <motion.ul
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {brands.map((name) => (
            <motion.li key={name} variants={item}>
              <span className="text-lg font-semibold tracking-tight text-slate-600 grayscale transition-all duration-300 hover:grayscale-0 hover:text-slate-400">
                {name}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
