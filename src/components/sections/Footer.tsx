import { motion } from "framer-motion";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#cta" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#050810] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-4 sm:flex-row sm:px-6 lg:px-8">
        <motion.div
          className="text-center sm:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-white">
            Studio<span className="text-violet-400">.</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Premium web development for modern teams.</p>
        </motion.div>
        <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer">
          {footerLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
