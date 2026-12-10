import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import Constellation from "./Constellation";
import Terminal from "./Terminal";
import { GithubIcon, LinkedinIcon, MagneticLink } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

function BigWord({ word, delay, className = "" }: { word: string; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const socials = [
    { href: profile.links.github, label: "GitHub", icon: <GithubIcon className="size-[18px]" /> },
    { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-[18px]" /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-[18px]" /> },
  ];

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-20 md:pt-32 lg:min-h-[100svh] lg:pb-24">
      {/* atmosphere */}
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute inset-0 -z-10"><Constellation /></div>
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 size-[620px] rounded-full bg-lime/10 blur-[140px]"
      />

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/[0.06] px-3 py-1.5 text-[13px] text-lime">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            Open to PFE &amp; Research Assistant roles
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
            <MapPin className="size-3.5" /> {profile.location}
          </span>
        </motion.div>

        <h1 className="font-display font-semibold leading-[0.88] tracking-[-0.045em] text-[clamp(4rem,18vw,11.5rem)] lg:text-[clamp(4rem,13.5vw,11.5rem)]">
          <span className="sr-only">{profile.firstName} {profile.lastName}, {profile.title}</span>
          <span aria-hidden="true">
            <BigWord word={profile.firstName} delay={0.15} />
            <BigWord
              word={profile.lastName}
              delay={0.28}
              className="pl-[0.6em] text-transparent [-webkit-text-stroke:1.5px_rgb(237_237_240_/_0.85)]"
            />
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-[-3.5rem] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="lg:pb-4"
          >
            <p className="font-display text-2xl font-medium text-ink md:text-[28px]">
              {profile.title}
              <span className="mt-1 block text-lime">{profile.focus}</span>
            </p>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-muted">
              {profile.intro} Currently at <span className="text-ink">{profile.school}</span>.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticLink href="#work">
                Explore My Work
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </MagneticLink>
              <MagneticLink href="#contact" variant="ghost">
                Let&apos;s Talk
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticLink>
            </div>

            <ul className="mt-8 flex items-center gap-2" aria-label="Social links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/60 hover:text-lime"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
              <li className="ml-2 font-mono text-xs text-faint">github.com/{profile.links.githubHandle}</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease }}
            style={{ transformPerspective: 1200 }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-faint lg:flex"
        aria-label="Scroll to About"
      >
        scroll
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="block h-4 w-px bg-lime"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
