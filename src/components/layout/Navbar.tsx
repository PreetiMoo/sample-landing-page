import { motion } from "framer-motion";

const links = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#how-it-works" },
  { label: "Work", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-[#070a12]/70 backdrop-blur-xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="shrink-0 text-sm font-semibold tracking-tight text-white transition-colors hover:text-violet-300"
        >
          Studio<span className="text-violet-400">.</span>
        </a>
        <nav
          className="flex min-w-0 flex-1 items-center justify-center gap-4 overflow-x-auto py-1 [-ms-overflow-style:none] [scrollbar-width:none] md:justify-center md:gap-8 [&::-webkit-scrollbar]:hidden"
          aria-label="Primary"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="shrink-0 text-xs text-slate-400 transition-colors hover:text-white sm:text-sm"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <motion.a
          href="#cta"
          className="shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-3 py-2 text-xs font-medium text-white shadow-lg shadow-violet-500/25 transition-[filter] hover:brightness-110 sm:px-4 sm:text-sm"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Book a call
        </motion.a>
      </div>
    </motion.header>
  );
}
