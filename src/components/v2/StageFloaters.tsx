import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

type Floater = {
  id: string;
  kind: "orb" | "ring" | "shard" | "dot";
  left: string;
  top: string;
  size: number;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
  opacity: number;
  scrollFactor: number;
};

const FLOATERS: Floater[] = [
  { id: "a", kind: "orb", left: "58%", top: "14%", size: 200, driftX: 28, driftY: -40, duration: 18, delay: 0, opacity: 0.16, scrollFactor: 0.35 },
  { id: "b", kind: "ring", left: "78%", top: "22%", size: 130, driftX: -22, driftY: 36, duration: 22, delay: 1.2, opacity: 0.28, scrollFactor: 0.55 },
  { id: "c", kind: "shard", left: "84%", top: "58%", size: 72, driftX: 18, driftY: -55, duration: 14, delay: 0.4, opacity: 0.34, scrollFactor: 0.7 },
  { id: "d", kind: "dot", left: "72%", top: "42%", size: 8, driftX: -14, driftY: 30, duration: 11, delay: 2, opacity: 0.6, scrollFactor: 0.45 },
  { id: "e", kind: "orb", left: "68%", top: "78%", size: 240, driftX: 36, driftY: -28, duration: 26, delay: 0.8, opacity: 0.12, scrollFactor: 0.25 },
  { id: "f", kind: "ring", left: "62%", top: "62%", size: 96, driftX: 20, driftY: -32, duration: 16, delay: 1.6, opacity: 0.22, scrollFactor: 0.6 },
  { id: "g", kind: "shard", left: "90%", top: "18%", size: 52, driftX: -30, driftY: 48, duration: 19, delay: 0.2, opacity: 0.26, scrollFactor: 0.8 },
  { id: "h", kind: "dot", left: "55%", top: "34%", size: 6, driftX: 24, driftY: -20, duration: 13, delay: 2.4, opacity: 0.5, scrollFactor: 0.5 },
  { id: "i", kind: "dot", left: "91%", top: "38%", size: 5, driftX: -18, driftY: 26, duration: 10, delay: 0.6, opacity: 0.45, scrollFactor: 0.65 },
  { id: "j", kind: "shard", left: "74%", top: "88%", size: 56, driftX: 16, driftY: -44, duration: 17, delay: 1.1, opacity: 0.26, scrollFactor: 0.4 },
];

const FloaterNode = ({
  item,
  progress,
  reduce,
}: {
  item: Floater;
  progress: MotionValue<number>;
  reduce: boolean;
}) => {
  const scrollY = useTransform(progress, [0, 1], [0, -280 * item.scrollFactor]);
  const scrollRotate = useTransform(progress, [0, 1], [0, item.kind === "ring" ? 120 : 35]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: item.left,
        top: item.top,
        width: item.size,
        height: item.size,
        y: reduce ? undefined : scrollY,
        rotate: reduce || (item.kind !== "ring" && item.kind !== "shard") ? undefined : scrollRotate,
      }}
    >
      <motion.div
        className="h-full w-full"
        style={{ opacity: item.opacity }}
        animate={
          reduce
            ? undefined
            : {
                x: [0, item.driftX, -item.driftX * 0.55, 0],
                y: [0, item.driftY, item.driftY * 0.35, 0],
                ...(item.kind === "ring" ? { scale: [1, 1.08, 1] } : {}),
                ...(item.kind === "dot"
                  ? { opacity: [item.opacity * 0.4, item.opacity, item.opacity * 0.5] }
                  : {}),
              }
        }
        transition={{
          duration: item.duration,
          delay: item.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {item.kind === "orb" && (
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, hsl(0 72% 56% / 0.55), hsl(0 0% 100% / 0.08) 45%, transparent 70%)",
              filter: "blur(2px)",
            }}
          />
        )}
        {item.kind === "ring" && (
          <div
            className="h-full w-full rounded-full border border-white/30"
            style={{ boxShadow: "inset 0 0 24px hsl(0 0% 100% / 0.08)" }}
          />
        )}
        {item.kind === "shard" && (
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(135deg, hsl(0 0% 100% / 0.35), hsl(0 72% 46% / 0.45), transparent)",
              clipPath: "polygon(20% 0%, 100% 15%, 80% 100%, 0% 75%)",
              filter: "blur(0.5px)",
            }}
          />
        )}
        {item.kind === "dot" && <div className="h-full w-full rounded-full bg-white" />}
      </motion.div>
    </motion.div>
  );
};

/** Abstract moving stage debris — not project imagery */
const StageFloaters = () => {
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 28, mass: 0.4 });

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden>
      {FLOATERS.map((item) => (
        <FloaterNode key={item.id} item={item} progress={smooth} reduce={reduce} />
      ))}
    </div>
  );
};

export default StageFloaters;
