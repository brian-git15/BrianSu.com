import { motion, useReducedMotion } from "motion/react";

/** Decorative SVG waveform — V2-only asset, not from classic site */
const Waveform = ({ className = "" }: { className?: string }) => {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 800 120"
      className={className}
      fill="none"
      aria-hidden
      initial={reduce ? false : { opacity: 0, pathLength: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8 }}
    >
      <motion.path
        d="M0 60 C40 20, 80 100, 120 60 S200 20, 240 60 S320 110, 360 60 S440 10, 480 60 S560 100, 600 60 S680 25, 720 60 S760 90, 800 60"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.5"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
      />
      <motion.path
        d="M0 60 C50 40, 90 80, 140 60 S230 35, 280 60 S360 95, 420 60 S520 30, 580 60 S660 85, 720 60 S760 50, 800 60"
        stroke="hsl(0 72% 46%)"
        strokeWidth="1.25"
        strokeOpacity="0.7"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
      />
    </motion.svg>
  );
};

export default Waveform;
