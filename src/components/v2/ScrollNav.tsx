import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Briefcase, FolderKanban, House, User } from "lucide-react";

const sections = [
  { id: "top", label: "Top", Icon: House },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "about", label: "About", Icon: User },
] as const;

const SIZE = 560;
/** Show a slim chord of the disc — bigger circle, less protrusion */
const VISIBLE = 148;
const STEP = 360 / sections.length;
const TOTAL_ROT = (sections.length - 1) * STEP;
/** Midway between page-edge clip and outer rim */
const ICON_R = SIZE / 2 - VISIBLE / 2;
/** Playhead sits on the left edge — home starts there, not at 12 o'clock */
const PLAYHEAD = -90;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

const normDelta = (d: number) => {
  let x = d;
  while (x > 180) x -= 360;
  while (x < -180) x += 360;
  return x;
};

const maxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

const scrollToProgress = (p: number) => {
  window.scrollTo({ top: clamp(p, 0, 1) * maxScroll(), behavior: "instant" });
};

const angleFromEvent = (clientX: number, clientY: number) => {
  // Disc center sits past the right edge when VISIBLE < SIZE/2
  const cx = window.innerWidth - VISIBLE + SIZE / 2;
  const cy = window.innerHeight / 2;
  return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
};

const SectionIcon = ({
  index,
  active,
  label,
  Icon,
  rotate,
  onGo,
}: {
  index: number;
  active: boolean;
  label: string;
  Icon: (typeof sections)[number]["Icon"];
  rotate: MotionValue<number>;
  onGo: () => void;
}) => {
  // Seat icons CCW from the playhead so clockwise spin (scroll down) brings the next one in
  const seat = PLAYHEAD - index * STEP;
  const counter = useTransform(rotate, (r) => -(r + seat));

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2"
      style={{
        width: 0,
        height: 0,
        transform: `rotate(${seat}deg) translateY(-${ICON_R}px)`,
      }}
    >
      <button
        type="button"
        className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 shadow-[0_4px_20px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors"
        style={{
          background: active ? "hsla(0,72%,46%,0.7)" : "rgba(0,0,0,0.6)",
          boxShadow: active
            ? "0 0 18px hsla(0,72%,46%,0.55)"
            : "0 4px 20px rgba(0,0,0,0.45)",
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onGo();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label={label}
        aria-current={active ? "true" : undefined}
        title={label}
      >
        <motion.span className="flex items-center justify-center" style={{ rotate: counter }}>
          <Icon
            className="h-5 w-5"
            strokeWidth={1.75}
            color={active ? "#fff" : "rgba(255,255,255,0.65)"}
          />
        </motion.span>
      </button>
    </div>
  );
};

/** Half-clipped vinyl TOC — spins with scroll, drag to scrub the page */
const ScrollNav = () => {
  const [active, setActive] = useState("top");
  const [barProgress, setBarProgress] = useState(0);
  const reduce = useReducedMotion();
  const dragging = useRef(false);
  const lastAngle = useRef(0);
  const intended = useRef(0);

  const { scrollYProgress } = useScroll();
  const rotateRaw = useMotionValue(0);
  const rotate = useSpring(rotateRaw, {
    stiffness: reduce ? 320 : 140,
    damping: reduce ? 40 : 28,
    mass: 0.28,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (dragging.current) return;
    intended.current = v * TOTAL_ROT;
    rotateRaw.set(intended.current);
  });

  useEffect(() => {
    const onScroll = () => {
      const max = maxScroll();
      setBarProgress(max > 0 ? window.scrollY / max : 0);

      const mid = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const s of sections) {
        if (s.id === "top") continue;
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= mid) current = s.id;
      }
      if (window.scrollY < window.innerHeight * 0.45) current = "top";
      setActive(current);
    };

    onScroll();
    intended.current = scrollYProgress.get() * TOTAL_ROT;
    rotateRaw.set(intended.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [rotateRaw, scrollYProgress]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.preventDefault();
    dragging.current = true;
    lastAngle.current = angleFromEvent(e.clientX, e.clientY);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    (e.currentTarget as HTMLElement).style.cursor = "grabbing";
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const ang = angleFromEvent(e.clientX, e.clientY);
      const delta = normDelta(ang - lastAngle.current);
      lastAngle.current = ang;

      intended.current = clamp(intended.current + delta, 0, TOTAL_ROT);
      rotateRaw.set(intended.current);
      scrollToProgress(intended.current / TOTAL_ROT);
    },
    [rotateRaw]
  );

  const endDrag = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      dragging.current = false;
      (e.currentTarget as HTMLElement).style.cursor = "grab";
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }

      const snapped = clamp(Math.round(intended.current / STEP), 0, sections.length - 1);
      intended.current = snapped * STEP;
      rotateRaw.set(intended.current);
      const target = sections[snapped];
      if (target.id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
      else
        document.getElementById(target.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [rotateRaw]
  );

  const goTo = (id: string, index: number) => {
    rotateRaw.set(index * STEP);
    if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="stage-progress" aria-hidden>
        <div className="stage-progress-bar" style={{ transform: `scaleX(${barProgress})` }} />
      </div>

      <nav
        className="vinyl-wheel fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 md:block"
        aria-label="Page sections"
      >
        <div className="relative overflow-hidden" style={{ width: VISIBLE, height: SIZE }}>
          <div
            className="pointer-events-none absolute left-2 top-1/2 z-20 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.75)]"
            aria-hidden
          />

          <motion.div
            className="absolute left-0 top-0 touch-none select-none"
            style={{
              width: SIZE,
              height: SIZE,
              rotate,
              cursor: "grab",
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <svg
              viewBox="0 0 420 420"
              className="pointer-events-none h-full w-full drop-shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
              aria-hidden
            >
              <defs>
                <radialGradient id="vinyl-disc" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2c2c2c" />
                  <stop offset="40%" stopColor="#121212" />
                  <stop offset="100%" stopColor="#060606" />
                </radialGradient>
                <radialGradient id="vinyl-label" cx="40%" cy="35%" r="60%">
                  <stop offset="0%" stopColor="#d32f2f" />
                  <stop offset="55%" stopColor="#9a1616" />
                  <stop offset="100%" stopColor="#5c0d0d" />
                </radialGradient>
              </defs>

              <circle cx="210" cy="210" r="204" fill="url(#vinyl-disc)" />
              <circle
                cx="210"
                cy="210"
                r="204"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="2"
              />

              {Array.from({ length: 28 }, (_, i) => (
                <circle
                  key={i}
                  cx="210"
                  cy="210"
                  r={58 + i * 4.8}
                  fill="none"
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth={i % 3 === 0 ? 1.4 : 0.6}
                />
              ))}

              <circle
                cx="210"
                cy="210"
                r="200"
                fill="none"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="3"
                strokeDasharray="60 520"
                strokeDashoffset="40"
              />

              <circle cx="210" cy="210" r="62" fill="url(#vinyl-label)" />
              <circle
                cx="210"
                cy="210"
                r="62"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.25"
              />
              <circle cx="210" cy="210" r="10" fill="#0a0a0a" />
              <circle cx="210" cy="210" r="4" fill="#555" />
            </svg>

            {sections.map((s, i) => (
              <SectionIcon
                key={s.id}
                index={i}
                active={s.id === active}
                label={s.label}
                Icon={s.Icon}
                rotate={rotate}
                onGo={() => goTo(s.id, i)}
              />
            ))}
          </motion.div>
        </div>
      </nav>
    </>
  );
};

export default ScrollNav;
