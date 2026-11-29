import { useSearchParams } from "react-router-dom";
import V2Experience from "@/components/v2/V2Experience";
import V2Projects from "@/components/v2/V2Projects";
import V2About from "@/components/v2/V2About";

type Tab = "experience" | "projects" | "about";

const isValidTab = (value: string | null): value is Tab =>
  value === "experience" || value === "projects" || value === "about";

const tabs: { id: Tab; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
];

const V2Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const tab: Tab = isValidTab(tabParam) ? tabParam : "experience";

  const selectTab = (id: Tab) => {
    if (id === "experience") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tab: id }, { replace: true });
    }
  };

  return (
    <div className="w-full">
      <nav className="flex items-center gap-1 border-b border-white/15" aria-label="Sections">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => selectTab(t.id)}
              className={`relative min-h-11 px-3 py-2.5 text-sm transition-colors duration-200 ${
                active ? "text-white" : "text-white/45 hover:text-white/75"
              }`}
            >
              {t.label}
              {active && (
                <span className="absolute inset-x-3 -bottom-px h-px bg-[hsl(var(--stage-mic))]" />
              )}
            </button>
          );
        })}
      </nav>

      <div key={tab} className="mt-6">
        {tab === "experience" && <V2Experience />}
        {tab === "projects" && <V2Projects />}
        {tab === "about" && <V2About />}
      </div>
    </div>
  );
};

export default V2Menu;
