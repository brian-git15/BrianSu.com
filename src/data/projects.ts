export type ProjectItem = {
  title: string;
  blurb: string;
  details: string;
  href?: string;
  demo?: string;
  accent: string;
};

export const projects: ProjectItem[] = [
  {
    title: "AVLIX",
    blurb: "AVL tree rotations as a Rubik’s Cube.",
    details:
      "Puzzle modes for learning balance factors, a campaign with optimal par, and free play scrambles.",
    href: "https://github.com/brian-git15/AVLIX",
    demo: "https://avlix.vercel.app/",
    accent: "#e11d2e",
  },
  {
    title: "NounwindLTO",
    blurb: "LLVM pass that proves nounwind across LTO.",
    details:
      "Interprocedural unwind lattice over call-graph SCCs; lowers safe invokes to call + br.",
    href: "https://github.com/brian-git15/riscvprune",
    accent: "#7dd3fc",
  },
  {
    title: "SLiM",
    blurb: "Small language models distilled from your LLM traffic.",
    details:
      "Fine-tune ingestion, distillation, quantization, and low-latency serving for specialized tasks.",
    href: "https://github.com/AyanSanaullah/SLiM",
    demo: "https://www.youtube.com/watch?v=Rhxzl5RAJs4",
    accent: "#a78bfa",
  },
  {
    title: "Kin",
    blurb: "Household money agent — TechTO 2026.",
    details:
      "MCP server exposing Convex tools so Cursor can read accounts, propose transfers, and route SMS.",
    href: "https://github.com/Kurtis24/TechTO",
    accent: "#34d399",
  },
  {
    title: "Arbittron",
    blurb: "Live sportsbook arbitrage — Hacklytics 2026.",
    details:
      "DraftKings / FanDuel windows with optimal stakes and 3D opportunity viz.",
    href: "https://github.com/Kurtis24/Hackalytics_Repo",
    demo: "https://www.youtube.com/watch?v=B8H1KTTGZHE",
    accent: "#fbbf24",
  },
  {
    title: "NanoWorks",
    blurb: "DNA origami shape generation.",
    details:
      "Description → 2D/3D fold designs with staple lists and visualization output.",
    href: "https://github.com/Kurtis24/Terrahacks-Hackathon",
    demo: "https://www.youtube.com/watch?v=N8X2oWvuaNU",
    accent: "#2dd4bf",
  },
];
