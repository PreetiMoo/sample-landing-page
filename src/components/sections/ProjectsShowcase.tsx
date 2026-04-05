import { motion } from "framer-motion";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeading } from "../ui/SectionHeading";

const projects = [
  {
    title: "Fintech onboarding",
    tag: "SaaS",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    alt: "Analytics dashboard on a laptop",
  },
  {
    title: "Creative agency site",
    tag: "Marketing",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80",
    alt: "Team collaborating in an office",
  },
  {
    title: "Developer platform",
    tag: "Product",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    alt: "Code on a monitor",
  },
];

export function ProjectsShowcase() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that perform"
          subtitle="Production-ready interfaces with motion, accessibility, and speed as defaults."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard className="group overflow-hidden p-0" hover>
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={900}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12] via-violet-950/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/0 to-sky-600/0 transition-all duration-300 group-hover:from-violet-600/25 group-hover:to-sky-600/20" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="text-xs font-medium uppercase tracking-wider text-violet-300/90">
                      {p.tag}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">{p.title}</h3>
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
