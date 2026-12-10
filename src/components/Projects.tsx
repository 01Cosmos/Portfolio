import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { projects, type Project } from "../data/profile";
import { Chip, GithubIcon, Reveal, SectionHeading } from "./ui";
import ProjectVisualView from "./visuals/ProjectVisuals";

function TiltVisual({ project }: { project: Project }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 150, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const bg = useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(198,255,61,0.10), transparent 60%)`);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => { mx.set(0.5); my.set(0.5); };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-line bg-bg"
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="absolute inset-0 p-2 sm:p-4">
        <ProjectVisualView kind={project.visual} />
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-[10.5px] text-faint">illustrative diagram</span>
    </motion.div>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const flip = index % 2 === 1;
  return (
    <article
      id={`project-${project.id}`}
      className="lg:sticky"
      style={{ top: `${96 + index * 14}px` }}
    >
      <Reveal y={40}>
      <div className="group rounded-[28px] border border-line bg-surface p-3 shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)] transition-colors duration-500 hover:border-line-strong sm:p-4">
        <div className={`grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <TiltVisual project={project} />

          <div className="px-3 pb-4 sm:px-4 lg:py-6">
            <div className="mb-4 flex items-center gap-3 text-sm">
              <span className="text-lime">{project.category}</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="text-faint">{project.role}</span>
            </div>
            <h3 className="font-display text-4xl font-semibold leading-[1.05] md:text-5xl">{project.name}</h3>
            <p className="mt-3 text-xl text-ink/90">{project.tagline}</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{project.summary}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.stack.map((s) => <li key={s}><Chip>{s}</Chip></li>)}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-bg transition-colors hover:bg-lime"
              >
                Read case study <ArrowUpRight className="size-4" />
              </button>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-[15px] transition-colors hover:border-lime hover:text-lime"
              >
                <GithubIcon className="size-4" /> Code
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-[15px] transition-colors hover:border-lime hover:text-lime"
                >
                  <ExternalLink className="size-4" /> Live demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      </Reveal>
    </article>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] border border-line bg-surface sm:rounded-[28px]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur transition-colors hover:border-lime hover:text-lime"
        >
          <X className="size-5" />
        </button>

        <div className="aspect-[3/2] max-h-[340px] w-full border-b border-line bg-bg p-4 sm:aspect-[16/8]">
          <ProjectVisualView kind={project.visual} />
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-sm text-lime">{project.category} · case study</p>
          <h3 id="case-title" className="mt-2 font-display text-4xl font-semibold md:text-5xl">{project.name}</h3>
          <p className="mt-3 text-lg text-muted">{project.summary}</p>

          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_240px]">
            <div className="space-y-10">
              <section>
                <h4 className="mb-4 font-display text-lg font-semibold">What I did</h4>
                <ul className="space-y-3">
                  {project.contributions.map((c) => (
                    <li key={c} className="flex gap-3 text-[15.5px] leading-relaxed text-ink/90">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lime" />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h4 className="mb-4 font-display text-lg font-semibold">Key features</h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3 text-[15px]">
                      <Check className="size-4 shrink-0 text-lime" /> {f}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6 md:border-l md:border-line md:pl-8">
              <div>
                <p className="mb-1 text-sm text-faint">Role</p>
                <p>{project.role}</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-faint">Stack</p>
                <div className="flex flex-wrap gap-2">{project.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-5 font-medium text-bg transition-colors hover:bg-white"
                >
                  <GithubIcon className="size-4" /> View on GitHub
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-5 hover:border-lime hover:text-lime"
                  >
                    <ExternalLink className="size-4" /> Live demo
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            path="~/work"
            title="Featured projects"
            lede="Seven projects, from a team-built full-stack web app down to servers, shells, threads and containers. Each diagram shows the mechanism at work."
          />
        </div>

        <div className="space-y-6 lg:space-y-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <CaseStudy project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
