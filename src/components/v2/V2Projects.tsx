import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

const ease = [0.23, 1, 0.32, 1] as const;

const V2Projects = () => {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="scroll-section px-6 py-28 sm:px-10 lg:px-12 lg:py-36">
      <div className="mr-auto max-w-2xl lg:max-w-3xl">
        <motion.h2
          className="text-sm font-medium uppercase tracking-[0.14em] text-white/45"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.65, ease }}
        >
          Projects
        </motion.h2>

        <motion.div
          className="mt-4 h-px origin-left bg-[hsl(var(--stage-mic))]"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.8, ease }}
        />

        <div className="mt-14 space-y-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              className="group relative overflow-hidden border-b border-white/10 py-8"
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: (i % 3) * 0.06, ease }}
              whileHover={reduce ? undefined : { x: 6 }}
            >
              <motion.span
                className="absolute left-0 top-0 h-full w-[2px] origin-top"
                style={{ background: p.accent }}
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 + (i % 3) * 0.05, ease }}
              />

              {!reduce && (
                <motion.span
                  className="pointer-events-none absolute -right-4 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: p.accent }}
                  aria-hidden
                />
              )}

              <div className="pl-5">
                <h3 className="font-display text-3xl tracking-[-0.02em] text-white md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-white/60 md:text-base">{p.blurb}</p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/40">{p.details}</p>
                <div className="mt-4 flex gap-4">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
                    >
                      Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
                    >
                      Code <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default V2Projects;
