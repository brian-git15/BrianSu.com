import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Youtube } from "lucide-react";
import { getBlogPosts } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog";

const YOUTUBE_URL = "https://www.youtube.com/channel/UCN19tbojkpXjS1GtuFRDV-g";

const V2About = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    getBlogPosts().then(setPosts);
  }, []);

  return (
    <div
      className="v2-enter space-y-5 rounded-lg border border-white/10 bg-black/35 p-5 backdrop-blur-md"
      style={{ animationDelay: "60ms" }}
    >
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-white/75">
          Hi, I&apos;m Brian — embedded software engineer and second-year computer science student.
          I&apos;m at Nokia&apos;s Ottawa office this term; if you&apos;re in the area, say hi!
        </p>
        <p className="text-sm leading-relaxed text-white/75">
          Outside of work I&apos;m a singer and songwriter (still working on it), ex-varsity athlete,
          and current running enthusiast.
        </p>
        <p className="text-sm leading-relaxed text-white/75">
          I was on the{" "}
          <a
            href="https://www.youtube.com/@waterboysacappella"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline decoration-white/35 underline-offset-2 transition-colors hover:decoration-[hsl(var(--stage-mic))]"
          >
            Waterboys A-Cappella group
          </a>{" "}
          (Fall 2025). I&apos;m currently writing a song — stay tuned for that.
        </p>
      </div>

      <a
        href={YOUTUBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
        aria-label="YouTube channel"
      >
        <Youtube className="h-4 w-4" />
        YouTube
      </a>

      {posts.length > 0 && (
        <div className="border-t border-white/10 pt-4">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-white/45">
            Writing
          </p>
          <ul className="mt-3 space-y-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-sm text-white/85 underline decoration-white/25 underline-offset-2 transition-colors hover:text-white hover:decoration-white/55"
                >
                  {post.title}
                </Link>
                {post.date && (
                  <span className="ml-2 text-xs text-white/35">
                    {new Date(post.date).toLocaleDateString("en-CA", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default V2About;
