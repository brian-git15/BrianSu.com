import { currentExperience, previousExperience } from "@/data/experience";

const ExperienceRow = ({
  title,
  description,
  logo,
  delay,
  featured,
}: {
  title: string;
  description: string;
  logo?: string;
  delay: number;
  featured?: boolean;
}) => (
  <article
    className={`v2-enter group flex items-start gap-3 rounded-lg border px-3 py-3 backdrop-blur-md transition-[background-color,border-color,transform] duration-200 ${
      featured
        ? "border-white/20 bg-white/[0.08]"
        : "border-white/10 bg-black/30 hover:border-white/18 hover:bg-black/40"
    }`}
    style={{
      animationDelay: `${delay}ms`,
      transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
    }}
  >
    {logo && (
      <div className="mt-0.5 flex h-9 w-11 shrink-0 items-center justify-center overflow-hidden rounded bg-white/10">
        <img src={logo} alt="" className="max-h-full max-w-full object-contain" />
      </div>
    )}
    <div className="min-w-0">
      <h2 className="text-sm font-medium tracking-tight text-white">{title}</h2>
      <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-white/60">{description}</p>
    </div>
  </article>
);

const V2Experience = () => {
  return (
    <div className="w-full">
      <p
        className="v2-enter text-[0.7rem] font-medium uppercase tracking-[0.16em] text-white/45"
        style={{ animationDelay: "60ms" }}
      >
        Currently
      </p>
      <div className="mt-2 space-y-2">
        {currentExperience.map((item, i) => (
          <ExperienceRow
            key={item.title}
            {...item}
            featured={i === 0}
            delay={100 + i * 55}
          />
        ))}
      </div>

      <p
        className="v2-enter mt-8 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-white/45"
        style={{ animationDelay: "220ms" }}
      >
        Previously
      </p>
      <div className="mt-2 space-y-2">
        {previousExperience.map((item, i) => (
          <ExperienceRow key={item.title} {...item} delay={260 + i * 55} />
        ))}
      </div>
    </div>
  );
};

export default V2Experience;
