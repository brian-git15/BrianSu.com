import { motion, useReducedMotion } from "motion/react";
import { currentExperience, previousExperience, type ExperienceItem } from "@/data/experience";

const ease = [0.23, 1, 0.32, 1] as const;

const Row = ({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) => {
  const reduce = useReducedMotion();
  const fromLeft = index % 2 === 0;

  return (
    <motion.article
      className="group border-b border-white/10 py-7"
      initial={
        reduce
          ? false
          : { opacity: 0, x: fromLeft ? -56 : 56, y: 28, filter: "blur(8px)" }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease }}
      whileHover={reduce ? undefined : { x: 8 }}
    >
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">
          <h3 className="text-xl font-medium tracking-tight text-white md:text-2xl">
            {item.role}
          </h3>
          <p className="mt-1 text-sm text-white/45">{item.place}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
            {item.description}
          </p>
        </div>
        {item.logo && (
          <div
            className="mb-[-0.2rem] flex h-11 w-[4.5rem] shrink-0 items-end justify-end opacity-80 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden
          >
            <img
              src={item.logo}
              alt=""
              className="max-h-9 max-w-full object-contain object-right"
            />
          </div>
        )}
      </div>
    </motion.article>
  );
};

const V2Experience = () => {
  const reduce = useReducedMotion();
  let n = 0;

  return (
    <section id="experience" className="scroll-section px-6 py-28 sm:px-10 lg:px-12 lg:py-36">
      <div className="mr-auto max-w-2xl lg:max-w-3xl">
        <motion.h2
          className="text-sm font-medium uppercase tracking-[0.14em] text-white/45"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.65, ease }}
        >
          Experience
        </motion.h2>

        <motion.div
          className="mt-4 h-px origin-left bg-[hsl(var(--stage-mic))]"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.8, ease }}
        />

        <motion.p
          className="mt-12 text-sm text-white/40"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
        >
          Currently
        </motion.p>
        <div className="mt-2">
          {currentExperience.map((item) => (
            <Row key={item.role} item={item} index={n++} />
          ))}
        </div>

        <motion.p
          className="mt-16 text-sm text-white/40"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
        >
          Previously
        </motion.p>
        <div className="mt-2">
          {previousExperience.map((item) => (
            <Row key={item.role} item={item} index={n++} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default V2Experience;
