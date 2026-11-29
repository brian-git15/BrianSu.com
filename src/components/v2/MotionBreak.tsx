import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Decorative motion interval between sections — shapes only, no content claims */
const MotionBreak = ({ accent = false }: { accent?: boolean }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0.15, 0.45], [0.2, 1]);
  const orbX = useTransform(scrollYProgress, [0, 1], ["-20%", "110%"]);
  const shardRotate = useTransform(scrollYProgress, [0, 1], [-18, 28]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0.35]);

  return (
    <section ref={ref} className="relative my-4 h-24 overflow-hidden md:my-8 md:h-32" aria-hidden>
      <motion.div
        className="absolute left-[8%] right-[8%] top-1/2 h-px origin-left"
        style={{
          scaleX: reduce ? 1 : lineScale,
          opacity: reduce ? 0.35 : opacity,
          background: accent
            ? "linear-gradient(90deg, transparent, hsl(0 72% 46% / 0.8), transparent)"
            : "linear-gradient(90deg, transparent, hsl(0 0% 100% / 0.35), transparent)",
        }}
      />

      {!reduce && (
        <>
          <motion.div
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
            style={{
              x: orbX,
              opacity,
              background: accent ? "hsl(0 72% 52%)" : "hsl(0 0% 100% / 0.7)",
              boxShadow: accent
                ? "0 0 18px hsl(0 72% 46% / 0.7)"
                : "0 0 14px hsl(0 0% 100% / 0.45)",
            }}
          />
          <motion.div
            className="absolute left-[18%] top-[28%] h-10 w-7"
            style={{
              rotate: shardRotate,
              opacity,
              background:
                "linear-gradient(160deg, hsl(0 0% 100% / 0.25), transparent 70%)",
              clipPath: "polygon(30% 0, 100% 20%, 70% 100%, 0 70%)",
            }}
          />
          <motion.div
            className="absolute right-[22%] bottom-[22%] h-8 w-8 rounded-full border border-white/25"
            style={{ opacity, scale: lineScale }}
          />
        </>
      )}
    </section>
  );
};

export default MotionBreak;
