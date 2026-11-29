import { useCallback, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { Mail, Github, Linkedin, FileText } from "lucide-react";
import V2Experience from "@/components/v2/V2Experience";
import V2Projects from "@/components/v2/V2Projects";
import V2About from "@/components/v2/V2About";
import ScrollNav from "@/components/v2/ScrollNav";
import StageFloaters from "@/components/v2/StageFloaters";
import MotionBreak from "@/components/v2/MotionBreak";
import RightStage from "@/components/v2/RightStage";

const RESUME_URL =
  "https://drive.google.com/file/d/1NTMU4GsfoyuC2NVky5DLriJLqZAc-3Zn/view?usp=drive_link";

const links = [
  { label: "Resume", href: RESUME_URL, primary: true, icon: FileText },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brian-su-70990a24a/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/brian-git15", icon: Github },
  { label: "Email", href: "mailto:B33su@uwaterloo.ca", icon: Mail },
];

const name = "Brian Su";

const Index = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.35 });

  const photoY = useTransform(smooth, [0, 1], ["0%", "-18%"]);
  const photoScale = useTransform(smooth, [0, 1], [1.06, 1]);
  const photoBright = useTransform(smooth, [0, 0.35, 1], [0.95, 0.82, 0.62]);
  const photoFilter = useTransform(photoBright, (v) => `brightness(${v})`);
  const heroOpacity = useTransform(smooth, [0, 0.18], [1, 0]);
  const heroY = useTransform(smooth, [0, 0.22], [0, -80]);
  const veilY = useTransform(smooth, [0, 0.12], ["8vh", "0vh"]);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
    });
  }, []);

  return (
    <div
      ref={stageRef}
      className="site-v2 relative text-white"
      onPointerMove={onPointerMove}
      style={{ ["--spot-x" as string]: "70%", ["--spot-y" as string]: "30%" }}
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <motion.img
          src="/image.jpg"
          alt=""
          className="absolute inset-0 h-[120%] w-full object-cover object-[40%_28%] sm:object-[44%_24%] lg:object-[46%_20%]"
          style={
            reduce
              ? undefined
              : { y: photoY, scale: photoScale, filter: photoFilter }
          }
        />
        <div className="stage-scrim absolute inset-0" />
        <div className="stage-spotlight absolute inset-0" />
        <div className="stage-grain absolute inset-0 opacity-[0.15]" />
      </div>

      <ScrollNav />
      <StageFloaters />

      <main className="relative z-10">
        <motion.section
          id="top"
          className="relative flex min-h-[100svh] flex-col justify-end px-6 pb-20 pt-24 sm:px-10 lg:justify-center lg:px-12 lg:pb-24 lg:pt-20"
          style={reduce ? undefined : { opacity: heroOpacity, y: heroY }}
        >
          <RightStage />
          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <div className="max-w-xl">
              <motion.p
                className="text-sm text-white/45"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              >
                Toronto / Waterloo / Ottawa
              </motion.p>

              <h1 className="mt-3 font-display text-[clamp(3.25rem,10vw,5.75rem)] leading-[0.9] tracking-[-0.02em]">
                {name.split("").map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    className="inline-block"
                    initial={reduce ? false : { opacity: 0, y: 64 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.08 + i * 0.045,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                className="mt-5 text-base text-white/60"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: [0.23, 1, 0.32, 1] }}
              >
                DSP Firmware Engineer @ Nokia · CS @ Waterloo
              </motion.p>

              <motion.div
                className="mt-8 flex flex-wrap items-center gap-3"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
              >
                {links.map((link) =>
                  link.primary ? (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="stage-cta group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-white px-4 py-2.5 text-sm font-medium text-black"
                      whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                      whileTap={reduce ? undefined : { scale: 0.97 }}
                      transition={{ type: "spring", duration: 0.35, bounce: 0.25 }}
                    >
                      <span className="stage-cta-shine" aria-hidden />
                      <link.icon className="relative h-4 w-4" />
                      <span className="relative">{link.label}</span>
                    </motion.a>
                  ) : (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white/65"
                      aria-label={link.label}
                      whileHover={
                        reduce
                          ? undefined
                          : { y: -2, borderColor: "rgba(255,255,255,0.5)", color: "#fff" }
                      }
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      transition={{ type: "spring", duration: 0.3, bounce: 0.2 }}
                    >
                      <link.icon className="h-4 w-4" />
                    </motion.a>
                  )
                )}
              </motion.div>
            </div>
          </div>

          <motion.a
            href="#experience"
            className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/35"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            <motion.span
              className="h-8 w-px bg-white/40"
              animate={reduce ? undefined : { scaleY: [0.5, 1, 0.5], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "top" }}
            />
          </motion.a>
        </motion.section>

        <motion.div className="stage-content-veil" style={reduce ? undefined : { y: veilY }}>
          <MotionBreak accent />
          <V2Experience />
          <MotionBreak />
          <V2Projects />
          <MotionBreak accent />
          <V2About />

          <motion.footer
            className="border-t border-white/10 px-6 py-10 text-center text-sm text-white/35 sm:px-10"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          >
            Brian Su · {new Date().getFullYear()}
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
};

export default Index;
