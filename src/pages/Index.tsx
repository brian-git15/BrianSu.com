import { Mail, Github, Linkedin, FileText } from "lucide-react";
import V2Menu from "@/components/v2/V2Menu";

const RESUME_URL =
  "https://drive.google.com/file/d/1NTMU4GsfoyuC2NVky5DLriJLqZAc-3Zn/view?usp=drive_link";

const secondaryLinks = [
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/brian-su-70990a24a/" },
  { label: "GitHub", icon: Github, href: "https://github.com/brian-git15" },
  { label: "Email", icon: Mail, href: "mailto:B33su@uwaterloo.ca" },
];

const Index = () => {
  return (
    <div className="site-v2 relative min-h-screen text-white">
      {/* Full-bleed stage backdrop */}
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <img
          src="/image.jpg"
          alt=""
          className="v2-enter-photo absolute inset-0 h-full w-full object-cover object-[58%_12%] sm:object-[62%_12%] lg:object-[70%_10%]"
        />
        {/* Readability scrim — left heavy for copy, right open so the stage stays in frame */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/35 sm:via-black/75 sm:to-black/20 lg:via-black/72 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />
        <div className="stage-grain absolute inset-0 opacity-[0.18]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-24 pt-16 sm:px-10 lg:px-12 lg:pt-20">
        <header className="v2-enter max-w-lg">
          <h1 className="font-display text-[clamp(3rem,8vw,5rem)] leading-[0.9] tracking-[-0.02em] text-white">
            Brian Su
          </h1>
          <p className="mt-4 max-w-md text-[1.05rem] leading-snug text-white/75">
            Firmware by day. High notes by night.
          </p>
          <p className="mt-2 text-sm text-white/50">
            DSP @ Nokia · CS + Digital Hardware @ Waterloo
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="stage-cta inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-black transition-transform duration-200 active:scale-[0.97]"
              style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
            {secondaryLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-black/25 text-white/75 backdrop-blur-sm transition-[border-color,color,background-color,transform] duration-200 hover:border-white/40 hover:bg-black/40 hover:text-white active:scale-95"
                aria-label={link.label}
                style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </header>

        <div
          className="v2-enter mt-14 w-full max-w-xl lg:mt-16"
          style={{ animationDelay: "120ms" }}
        >
          <V2Menu />
        </div>
      </div>

    </div>
  );
};

export default Index;
