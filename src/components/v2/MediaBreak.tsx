import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type MediaBreakProps = {
  src: string;
  alt?: string;
  caption?: string;
  tall?: boolean;
};

const MediaBreak = ({ src, alt = "", caption, tall }: MediaBreakProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.05, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.35, 1, 1, 0.45]);

  return (
    <section ref={ref} className="relative my-6 overflow-hidden md:my-10">
      <div className={`relative w-full overflow-hidden ${tall ? "h-[70vh] min-h-[28rem]" : "h-[48vh] min-h-[20rem]"}`}>
        <motion.img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={reduce ? undefined : { y, scale, opacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
        {caption && (
          <motion.p
            className="absolute bottom-6 left-6 max-w-md text-sm text-white/70 sm:left-10 lg:left-12"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            {caption}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default MediaBreak;
