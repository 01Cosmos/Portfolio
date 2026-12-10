import { ArrowUp, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(2.4rem,8vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
              {profile.firstName} {profile.lastName}
              <span className="text-lime">.</span>
            </p>
            <p className="mt-4 font-mono text-[13px] text-faint">
              <span className="text-lime">$</span> c++ -Wall -Wextra -Werror portfolio.cpp &amp;&amp; ./portfolio
              <span className="caret ml-1" aria-hidden="true" />
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { href: profile.links.github, label: "GitHub", icon: <GithubIcon className="size-[18px]" /> },
              { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-[18px]" /> },
              { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-[18px]" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lime hover:text-lime"
              >
                {s.icon}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 grid size-11 place-items-center rounded-full bg-ink text-bg transition-colors hover:bg-lime"
            >
              <ArrowUp className="size-[18px]" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-faint sm:flex-row sm:justify-between">
          <p>© {year} {profile.firstName} {profile.lastName}. All rights reserved.</p>
          <p>Designed &amp; built with React, TypeScript, Tailwind CSS and Motion. Exit status 0.</p>
        </div>
      </div>
    </footer>
  );
}
