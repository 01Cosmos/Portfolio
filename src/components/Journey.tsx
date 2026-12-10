import { motion, useScroll, useSpring } from "motion/react";
import { Award, Briefcase, GraduationCap, Trophy} from "lucide-react";
import { useRef } from "react";
import { timeline, type TimelineItem } from "../data/profile";
import { PlaceholderTag, Reveal, SectionHeading } from "./ui";

const kindIcon: Record<TimelineItem["kind"], typeof Award> = {
  education: GraduationCap,
  experience: Briefcase,
  internship: Briefcase,
  hackathon: Trophy,
  certification: Award,
};
const kindLabel: Record<TimelineItem["kind"], string> = {
  education: "Education",
  experience: "Experience",
  internship: "Internship",
  hackathon: "Hackathon",
  certification: "Certification",
};

// const achIcon: Record<Achievement["kind"], typeof Award> = {
//   milestone: Flag,
//   hackathon: Trophy,
//   challenge: Code2,
//   certification: Award,
//   "open-source": GitPullRequest,
// };

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scale = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="journey" className="relative border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          path="~/journey"
          title="Experience & education"
          lede="From physics labs to the 1337 campus. Dashed entries are open slots for internships, hackathons and certifications still to come."
        />

        <ol ref={ref} className="relative">
          {/* rail */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[19px] w-px bg-line md:left-1/2" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scale }}
            className="absolute top-0 bottom-0 left-[19px] w-px origin-top bg-lime md:left-1/2"
          />
          {timeline.map((t, i) => {
            const Icon = kindIcon[t.kind];
            const right = i % 2 === 1;
            return (
              <li key={t.title + i} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-5 pb-10 last:pb-0 md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] md:gap-8">
                <div className={`hidden md:block ${right ? "md:order-1" : "md:order-3"}`} />
                <div className="relative z-10 md:order-2">
                  <span
                    className={`grid size-10 place-items-center rounded-full border bg-bg ${
                      t.current ? "border-lime text-lime shadow-[0_0_24px_rgba(198,255,61,0.45)]" : "border-line-strong text-muted"
                    }`}
                  >
                    <Icon className="size-[18px]" />
                  </span>
                </div>
                <Reveal className={right ? "md:order-3" : "md:order-1 md:text-right"} delay={0.05}>
                  <div
                    className={`rounded-2xl border border-line bg-bg p-5 transition-colors duration-300 hover:border-line-strong sm:p-6 ${
                      t.placeholder ? "placeholder-card" : ""
                    }`}
                  >
                    <div className={`mb-2 flex flex-wrap items-center gap-2 text-sm ${right ? "" : "md:justify-end"}`}>
                      <span className="text-lime">{kindLabel[t.kind]}</span>
                      <span className="text-faint">·</span>
                      <span className="whitespace-nowrap text-muted">{t.period}</span>
                      {t.current && (
                        <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-bg">Now</span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-snug">{t.title}</h3>
                    <p className="mt-1 text-[15px] text-muted">{t.org}</p>
                    {t.detail && <p className="mt-3 text-[15px] text-muted">{t.detail}</p>}
                    {t.placeholder && <div className="mt-3"><PlaceholderTag /></div>}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* achievements */}
        {/* <div id="achievements" className="mt-28">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h3 className="flex items-center gap-3 font-display text-3xl font-semibold md:text-4xl">
                <Sparkles className="size-7 text-lime" /> Achievements &amp; activities
              </h3>
              <p className="max-w-sm text-muted">Hackathons, challenges, certifications and open source.</p>
            </div>
          </Reveal> */}
          {/* <div role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a, i) => {
              const Icon = achIcon[a.kind];
              return (
                <Reveal key={a.title + i} delay={(i % 3) * 0.08}>
                  <div
                    role="listitem"
                    className={`group relative h-full overflow-hidden rounded-2xl border border-line bg-bg p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lime/40 ${
                      a.placeholder ? "placeholder-card" : ""
                    }`}
                  >
                    <Icon className={`mb-8 size-6 ${a.placeholder ? "text-faint" : "text-lime"}`} />
                    <h4 className={`font-display text-lg font-semibold ${a.placeholder ? "text-muted" : ""}`}>{a.title}</h4>
                    <p className="mt-2 text-[15px] text-muted">{a.detail}</p>
                    {a.placeholder && <div className="mt-4"><PlaceholderTag /></div>}
                  </div>
                </Reveal>
              );
            })}
          </div> */}
        {/* </div> */}
      </div>
    </section>
  );
}
