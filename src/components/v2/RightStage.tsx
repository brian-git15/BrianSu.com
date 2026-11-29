import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/** Kinetic field for the empty right half — abstract motion, not photo crop */
const RightStage = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 28, mass: 0.4 });
  const drift = useTransform(smooth, [0, 0.35], [0, -120]);
  const fade = useTransform(smooth, [0, 0.22], [1, 0]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-y-0 right-0 z-[6] hidden w-[55%] overflow-hidden md:block"
      style={reduce ? { opacity: 0.85 } : { y: drift, opacity: fade }}
      aria-hidden
    >
      <motion.div
        className="absolute right-[6%] top-[14%] h-[48vmin] w-[48vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(0 72% 46% / 0.38), hsl(0 0% 100% / 0.1) 40%, transparent 68%)",
        }}
        animate={reduce ? undefined : { scale: [1, 1.14, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-[10%] top-[18%] h-[40vmin] w-[40vmin] rounded-full border border-white/35"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.7)]" />
        <span className="absolute bottom-[16%] left-[6%] h-2 w-2 rounded-full bg-[hsl(0_72%_52%)] shadow-[0_0_16px_hsl(0_72%_46%/0.9)]" />
      </motion.div>

      <motion.div
        className="absolute right-[16%] top-[26%] h-[28vmin] w-[28vmin] rounded-full border border-white/20"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/80" />
      </motion.div>

      <motion.div
        className="absolute right-[26%] top-[46%] h-20 w-12"
        style={{
          background: "linear-gradient(150deg, hsl(0 0% 100% / 0.65), hsl(0 72% 46% / 0.55), transparent)",
          clipPath: "polygon(25% 0, 100% 18%, 72% 100%, 0 78%)",
        }}
        animate={
          reduce ? undefined : { y: [0, -32, 12, 0], x: [0, 16, -10, 0], rotate: [12, 24, 6, 12] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[6%] top-[60%] h-14 w-9"
        style={{
          background: "linear-gradient(160deg, hsl(0 0% 100% / 0.45), transparent)",
          clipPath: "polygon(20% 0, 100% 25%, 70% 100%, 0 70%)",
          rotate: reduce ? -8 : undefined,
        }}
        animate={reduce ? undefined : { y: [0, 26, -14, 0], rotate: [-8, 8, -16, -8] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      <motion.div
        className="absolute right-[40%] top-[10%] h-[72%] w-px origin-top"
        style={{
          background: "linear-gradient(to bottom, transparent, hsl(0 0% 100% / 0.65), transparent)",
          opacity: reduce ? 0.55 : undefined,
        }}
        animate={reduce ? undefined : { scaleY: [0.5, 1, 0.65], opacity: [0.35, 0.9, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {[
        { t: "14%", r: "20%", s: 6, d: 0 },
        { t: "32%", r: "4%", s: 4, d: 0.6 },
        { t: "52%", r: "28%", s: 5, d: 1.2 },
        { t: "68%", r: "12%", s: 4, d: 1.8 },
        { t: "38%", r: "38%", s: 3, d: 0.3 },
        { t: "78%", r: "32%", s: 3, d: 1 },
      ].map((m, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white"
          style={{ top: m.t, right: m.r, width: m.s, height: m.s, opacity: reduce ? 0.55 : undefined }}
          animate={
            reduce ? undefined : { y: [0, -22, 12, 0], opacity: [0.35, 1, 0.45, 0.35] }
          }
          transition={{ duration: 5.5 + i, delay: m.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <motion.svg
        viewBox="0 0 200 200"
        className="absolute right-[2%] top-[26%] h-[44vmin] w-[44vmin] text-white/40"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
      >
        <path
          d="M20 100 A80 80 0 0 1 180 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray={reduce ? undefined : "1"}
          pathLength={1}
          style={reduce ? { strokeDasharray: "0.7 0.3" } : undefined}
        />
      </motion.svg>
    </motion.div>
  );
};

export default RightStage;
