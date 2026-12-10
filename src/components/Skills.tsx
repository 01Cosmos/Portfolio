import { AnimatePresence, motion } from "motion/react";
import { Boxes, Code2, Cpu, Monitor, Server, Wrench } from "lucide-react";
import { useMemo, useState } from "react";
import { projects, skillGroups } from "../data/profile";
import { PlaceholderTag, SectionHeading } from "./ui";

const groupIcon: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Monitor,
  backend: Server,
  tools: Wrench,
  core: Boxes,
  systems: Cpu,
};

export default function Skills() {
  const [groupId, setGroupId] = useState(skillGroups[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const group = skillGroups.find((g) => g.id === groupId)!;

  // projects lit by the hovered skill, or by any skill of the open group
  const lit = useMemo(() => {
    const ids = new Set<string>();
    const pool = hover ? group.skills.filter((s) => s.name === hover) : group.skills;
    pool.forEach((s) => s.usedIn?.forEach((p) => ids.add(p)));
    return ids;
  }, [group, hover]);

  const total = new Set(skillGroups.filter((g) => !g.placeholder).flatMap((g) => g.skills.map((s) => s.name))).size;

  return (
    <section id="skills" className="relative border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          path="~/skills"
          title="A toolkit built from the system up."
          lede={`${total} skills across ${skillGroups.length} areas. Point at any skill to see which projects put it to work.`}
        />

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
          {/* category tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {skillGroups.map((g) => {
              const Icon = groupIcon[g.id] ?? Code2;
              const on = g.id === groupId;
              return (
                <button
                  key={g.id}
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={on}
                  aria-controls="skills-panel"
                  onClick={() => { setGroupId(g.id); setHover(null); }}
                  className={`relative flex min-h-12 shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] transition-colors ${
                    on ? "text-bg" : "text-muted hover:bg-white/[0.03] hover:text-ink"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 -z-0 rounded-xl bg-lime"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <Icon className="relative size-[18px]" />
                  <span className="relative whitespace-nowrap font-medium">{g.label}</span>
                  {!g.placeholder && (
                    <span className={`relative ml-auto hidden font-mono text-xs lg:inline ${on ? "text-bg/70" : "text-faint"}`}>
                      {g.skills.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div
            id="skills-panel"
            role="tabpanel"
            aria-labelledby={`tab-${groupId}`}
            className={`relative min-h-[420px] overflow-hidden rounded-3xl border border-line bg-bg p-6 sm:p-8 ${group.placeholder ? "placeholder-card" : ""}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={groupId}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-8 flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-3xl font-semibold">{group.label}</h3>
                  {group.placeholder && <PlaceholderTag />}
                </div>
                <p className="-mt-5 mb-8 text-muted">{group.blurb}</p>

                <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-3">
                  {group.skills.map((s, i) => (
                    <motion.li
                      key={s.name + i}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHover(s.name)}
                        onMouseLeave={() => setHover(null)}
                        onFocus={() => setHover(s.name)}
                        onBlur={() => setHover(null)}
                        className={`group flex h-full w-full items-center justify-between gap-3 rounded-2xl border px-4 py-4 sm:px-5 text-left transition-all duration-300 ${
                          hover === s.name
                            ? "border-lime/60 bg-lime/[0.07]"
                            : "border-line bg-surface hover:border-line-strong"
                        }`}
                      >
                        <span className="font-display text-[15px] font-medium sm:text-[17px]">{s.name}</span>
                        <span className="hidden font-mono text-[11px] text-faint sm:inline">
                          {s.usedIn?.length ? `${s.usedIn.length} proj` : ""}
                        </span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* projects wired to these skills */}
            {!group.placeholder && (
              <div className="mt-10 border-t border-line pt-6">
                <p className="mb-3 text-sm text-muted">
                  {hover ? <>Where <span className="text-ink">{hover}</span> shows up</> : "Projects using this group"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {projects.map((p) => {
                    const on = lit.has(p.id);
                    return (
                      <a
                        key={p.id}
                        href={`#project-${p.id}`}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[12.5px] transition-all duration-300 ${
                          on ? "border-lime/60 bg-lime/10 text-lime" : "border-line text-faint opacity-60"
                        }`}
                      >
                        <span className={`size-1.5 rounded-full ${on ? "bg-lime" : "bg-faint"}`} />
                        {p.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
