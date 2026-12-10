import { motion } from "motion/react";
import { Atom, Cpu, Layers, LineChart } from "lucide-react";
import { interests, path, principles, profile } from "../data/profile";
import { Reveal, SectionHeading } from "./ui";

const icons = [Cpu, Layers, Atom, LineChart];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading path="~/about" title="From the socket to the screen, I like knowing how every layer works." />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20">
          {/* statement */}
          <div>
            <Reveal>
              <p className="font-display text-2xl leading-snug text-ink md:text-[30px] md:leading-[1.3]">
                I'm {profile.firstName}, a software engineering student at{" "}
                <span className="text-lime">1337 (42 Network)</span>. I write{" "}
                <span className="underline decoration-lime/50 decoration-2 underline-offset-[6px]">C and C++</span>{" "}
                for the parts of software most people never see, like shells, servers and threads, and I build
                full-stack web apps with <span className="text-lime">React, TypeScript and Express.js</span> on top.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-lg text-muted">
                {profile.summary} I'm passionate about {interests.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")}.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-6 max-w-2xl rounded-2xl border border-lime/25 bg-lime/[0.04] p-5">
                <p className="text-[15px] leading-relaxed text-ink">
                  <span className="font-mono text-[13px] text-lime">status: </span>
                  {profile.seeking}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
                {profile.languages.map((l) => (
                  <div key={l.name}>
                    <dt className="font-display text-xl font-medium">{l.name}</dt>
                    <dd className="text-sm text-muted">{l.level}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* the path */}
          <Reveal delay={0.1}>
            <div className="relative rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <p className="mb-6 text-sm text-muted">
                What makes me different: I didn't arrive in software by a straight line.
              </p>
              <ol className="relative">
                <motion.span
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-line-strong via-line-strong to-lime"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
                {path.map((p, i) => {
                  const last = i === path.length - 1;
                  return (
                    <motion.li
                      key={p.label}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + i * 0.15, duration: 0.6 }}
                      className="relative grid grid-cols-[16px_minmax(0,1fr)] gap-5 pb-7 last:pb-0"
                    >
                      <span
                        className={`mt-1.5 size-[15px] rounded-full border-2 ${
                          last ? "border-lime bg-lime shadow-[0_0_20px_rgba(198,255,61,0.6)]" : "border-line-strong bg-bg"
                        }`}
                      />
                      <div>
                        <p className="font-mono text-xs text-faint">{p.year}</p>
                        <p className={`font-display text-xl font-medium ${last ? "text-lime" : "text-ink"}`}>{p.label}</p>
                        <p className="text-sm text-muted">{p.note}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* approach */}
        <div className="mt-20">
          <Reveal>
            <h3 className="mb-8 font-display text-2xl font-medium">How I approach problems</h3>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <article className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lime/40 hover:bg-raised">
                    <span className="mb-10 grid size-11 place-items-center rounded-xl border border-line text-muted transition-colors duration-500 group-hover:border-lime/50 group-hover:bg-lime group-hover:text-bg">
                      <Icon className="size-5" />
                    </span>
                    <h4 className="font-display text-lg font-semibold">{p.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
