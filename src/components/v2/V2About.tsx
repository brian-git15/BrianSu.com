import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { getBlogPosts } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog";
import Waveform from "@/components/v2/Waveform";

const YOUTUBE_URL = "https://www.youtube.com/channel/UCN19tbojkpXjS1GtuFRDV-g";
const ease = [0.23, 1, 0.32, 1] as const;

const V2About = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    getBlogPosts().then(setPosts);
  }, []);

  return (
    <section id="about" className="scroll-section px-6 py-28 sm:px-10 lg:px-12 lg:py-36">
      <div className="mr-auto max-w-2xl lg:max-w-3xl">
        <motion.h2
          className="text-sm font-medium uppercase tracking-[0.14em] text-white/45"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.65, ease }}
        >
          About
        </motion.h2>

        <motion.div
          className="mt-4 h-px origin-left bg-[hsl(var(--stage-mic))]"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.8, ease }}
        />

        <Waveform className="mt-10 h-14 w-full max-w-lg opacity-70" />

        <motion.div
          className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-white/70 md:text-lg"
          initial={reduce ? false : { opacity: 0, y: 48, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease }}
        >
          <p>
            Embedded software engineer and second-year computer science student. I&apos;m at Nokia
            in Ottawa this term — if you&apos;re in the area, say hi.
          </p>
          <p>
            Outside of work I sing and write songs, used to play varsity sports, and still run a
            lot. I was in{" "}
            <a
              href="https://www.youtube.com/@waterboysacappella"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white/60"
            >
              Waterboys A-Cappella
            </a>{" "}
            in Fall 2025. I&apos;m working on a song now.
          </p>
          <p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white/60"
            >
              YouTube
            </a>
          </p>
        </motion.div>

        {posts.length > 0 && (
          <motion.div
            className="mt-16 border-t border-white/10 pt-8"
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease }}
          >
            <p className="text-sm text-white/40">Writing</p>
            <ul className="mt-4 space-y-3">
              {posts.map((post, i) => (
                <motion.li
                  key={post.slug}
                  initial={reduce ? false : { opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease }}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-lg text-white/85 underline decoration-white/25 underline-offset-2 hover:decoration-white/55"
                  >
                    {post.title}
                  </Link>
                  {post.date && (
                    <span className="ml-3 text-sm text-white/35">
                      {new Date(post.date).toLocaleDateString("en-CA", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default V2About;
