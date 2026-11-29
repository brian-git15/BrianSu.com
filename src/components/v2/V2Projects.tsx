import { useState } from "react";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { ChevronDown, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "AVLIX",
    description:
      "AVLIX is a Rubik’s Cube-inspired puzzle game where instead of twisting cube faces, you perform AVL tree rotations to transform and balance the tree.",
    details: `A Rubik’s Cube for binary trees: in-order stays sorted while only the shape changes. Modes include a Tutorial for balance factors and rotations, a Campaign of curated levels with optimal par and stars, and Free Play with random scrambles.

Live at avlix.vercel.app.`,
    image: "/AVLIX.png",
    demo: "https://avlix.vercel.app/",
    github: "https://github.com/brian-git15/AVLIX",
  },
  {
    title: "NounwindLTO",
    description:
      "LLVM pass plugin that infers and applies nounwind at module/LTO scope, then lowers provably non-throwing invoke instructions to call + br to simplify exception handling control flow.",
    details: `Computes an interprocedural unwind lattice (Safe, Unknown, Throwing) over call graph SCCs. Marks defined functions as nounwind when analysis proves they cannot unwind. Conservatively handles unresolved/indirect calls and unknown external declarations.
Applies embedded runtime symbol policy for common Itanium/libc++ EH helper names.`,
    github: "https://github.com/brian-git15/riscvprune",
  },
  {
    title: "SLiM",
    description:
      "A real time Small Language Model generation factory that learns from your LLM and creates lightweight models to fit your hyperspecialized needs without draining credits",
    details: `SLiM (Small Language Model) is a pipeline that ingests fine-tuning data from user interactions, trains compact models, and serves them with very low latency. It includes model distillation, quantization, and an autopruning step to keep size and compute minimal.`,
    youtube: "https://www.youtube.com/watch?v=Rhxzl5RAJs4",
    github: "https://github.com/AyanSanaullah/SLiM",
  },
  {
    title: "Kin — Household Financial Guardian (TechTO 2026)",
    description:
      "Built the MCP server for Kin, a hackathon agent that watches a household's accounts and acts before money problems happen — exposing the full Convex backend to Cursor and routing inbound SMS through an LLM tool-planner.",
    details: `Kin is a 12-hour TechTO hackathon project: a "Ring-camera for your money" that sees across both partners' banks, the joint account, and an inbox of agreements, then proposes one-tap actions when it forecasts an overdraft.

My contribution: the MCP server — a stdio Model Context Protocol server that turns every public Convex function into an MCP tool.

Stack: TypeScript, Bun, MCP SDK, Convex, Backboard, Twilio.`,
    github: "https://github.com/Kurtis24/TechTO",
  },
  {
    title: "Arbittron",
    description:
      "Live DraftKings/FanDuel arbitrage with optimal stakes, 3D opportunity viz, and a Databricks transformer — Hacklytics 2026.",
    details: `Arbittron is a real-time opportunity engine designed to detect and quantify pricing inequalities across sportsbooks. By taking live odds from DraftKings and FanDuel, it identifies arbitrage windows and calculates stake allocation to lock in profit.`,
    youtube: "https://www.youtube.com/watch?v=B8H1KTTGZHE",
    github: "https://github.com/Kurtis24/Hackalytics_Repo",
  },
  {
    title: "NanoWorks",
    description:
      "A DNA Origami Generation tool that can generate any shape using DNA, inspired by Mark Rober",
    details: `NanoWorks converts a description into arbitrary 2D and 3D shapes, then scaffold/routing designs for DNA origami. It simulates strand interactions and outputs staple lists and visualization files.`,
    youtube: "https://www.youtube.com/watch?v=N8X2oWvuaNU",
    github: "https://github.com/Kurtis24/Terrahacks-Hackathon/tree/main?tab=readme-ov-file",
  },
];

function getYouTubeId(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    if (u.searchParams.has("v")) return u.searchParams.get("v");
  } catch {
    const m = url.match(/(?:v=|youtu\.be\/)([\w-]+)/);
    return m ? m[1] : null;
  }
  return null;
}

const V2Projects = () => {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <div className="grid w-full gap-2">
      {projects.map((p, i) => {
        const isOpen = open[p.title] || false;
        return (
          <Collapsible
            key={p.title}
            open={isOpen}
            onOpenChange={() => setOpen((prev) => ({ ...prev, [p.title]: !prev[p.title] }))}
          >
            <CollapsibleTrigger asChild>
              <button
                className="v2-enter group flex w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/30 px-3.5 py-3 text-left backdrop-blur-md transition-[background-color,border-color] duration-200 hover:border-white/20 hover:bg-black/45"
                style={{
                  animationDelay: `${70 + i * 40}ms`,
                  transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium tracking-tight text-white">{p.title}</h3>
                  {!isOpen && (
                    <p className="mt-0.5 line-clamp-1 text-[0.8125rem] text-white/50">
                      {p.description}
                    </p>
                  )}
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
                />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
              <div className="space-y-3 rounded-b-lg border border-t-0 border-white/10 bg-black/35 px-3.5 pb-4 pt-3 backdrop-blur-md">
                {p.image && (
                  <div className="overflow-hidden rounded-md border border-white/10">
                    <img src={p.image} alt={`${p.title} preview`} className="w-full object-contain" />
                  </div>
                )}
                {p.youtube &&
                  (() => {
                    const id = getYouTubeId(p.youtube);
                    if (!id) return null;
                    return (
                      <div className="relative aspect-video w-full overflow-hidden rounded-md border border-white/10">
                        <iframe
                          src={`https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`}
                          title={`${p.title} demo`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 h-full w-full"
                        />
                      </div>
                    );
                  })()}
                <p className="text-sm leading-relaxed text-white/65 whitespace-pre-line">{p.details}</p>
                <div className="flex flex-wrap items-center gap-4">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-white/85 transition-colors hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Play live
                    </a>
                  )}
                  {p.youtube && (
                    <a
                      href={p.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-white/85 transition-colors hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Watch demo
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-white/85 transition-colors hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
};

export default V2Projects;
