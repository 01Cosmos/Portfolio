import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon, Reveal, SplitText } from "./ui";

/**
 * The form composes an email in the visitor's mail app (no backend needed).
 * To receive messages directly, point `FORM_ENDPOINT` at a service such as
 * Formspree or Web3Forms — see README.md.
 */
const FORM_ENDPOINT = "";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "opened" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please add a valid email.";
    if (message.length < 10) next.message = "A few more words, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (FORM_ENDPOINT) {
      setStatus("sending");
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        setStatus(res.ok ? "sent" : "error");
        if (res.ok) e.currentTarget.reset();
      } catch {
        setStatus("error");
      }
      return;
    }
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  const field =
    "w-full rounded-xl border border-line bg-bg px-4 py-3.5 text-[16px] text-ink placeholder:text-faint outline-none transition-colors focus:border-lime/70";

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: "LinkedIn", value: profile.links.linkedinHandle, href: profile.links.linkedin, icon: LinkedinIcon },
    { label: "GitHub", value: profile.links.githubHandle, href: profile.links.github, icon: GithubIcon },
    ...(profile.showPhone ? [{ label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone }] : []),
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 md:py-36">
      <div aria-hidden="true" className="absolute bottom-[-30%] left-1/2 -z-10 size-[900px] -translate-x-1/2 rounded-full bg-lime/[0.07] blur-[160px]" />
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <p className="mb-6 font-mono text-sm text-lime"><span className="text-faint">asmae@1337</span>:~/contact</p>
        </Reveal>
        <SplitText
          as="h2"
          text="Have an interesting idea? Let's build something together."
          className="block max-w-5xl font-display text-[clamp(2.6rem,7vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <Reveal>
              <p className="max-w-md text-lg text-muted">
                I'm looking for a <span className="text-ink">PFE or Research Assistant</span> role in C++, systems,
                networking or full-stack web, and I'm happy to talk about anything from sockets to React.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <button
                type="button"
                onClick={copy}
                className="group mt-8 flex w-full items-center justify-between gap-4 rounded-2xl border border-line-strong bg-surface px-5 py-5 text-left transition-colors hover:border-lime"
                aria-label={`Copy email address ${profile.email}`}
              >
                <span className="min-w-0">
                  <span className="block text-sm text-faint">Email me directly</span>
                  <span className="block truncate font-display text-xl font-medium sm:text-2xl">{profile.email}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-bg">
                  {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
                </span>
              </button>
              <p className="mt-2 h-5 text-sm text-lime" aria-live="polite">{copied ? "Copied to clipboard" : ""}</p>
            </Reveal>

            <div role="list" className="mt-6 divide-y divide-line border-y border-line">
              {links.map((l, i) => (
                <Reveal key={l.label} delay={0.1 + i * 0.05}>
                  <div role="listitem">
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex min-h-16 items-center gap-4 py-4 transition-colors hover:text-lime"
                    >
                      <l.icon className="size-5 text-muted transition-colors group-hover:text-lime" />
                      <span className="w-20 text-sm text-faint">{l.label}</span>
                      <span className="min-w-0 flex-1 truncate">{l.value}</span>
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-2 block text-sm text-muted">Name</label>
                  <input id="c-name" name="name" autoComplete="name" className={field} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby="e-name" />
                  <p id="e-name" className="mt-1.5 text-sm text-red-300">{errors.name}</p>
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-2 block text-sm text-muted">Email</label>
                  <input id="c-email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby="e-email" />
                  <p id="e-email" className="mt-1.5 text-sm text-red-300">{errors.email}</p>
                </div>
              </div>
              <div className="mt-2">
                <label htmlFor="c-msg" className="mb-2 block text-sm text-muted">Message</label>
                <textarea id="c-msg" name="message" rows={6} className={`${field} resize-y`} placeholder="Tell me about the project, the role, or the idea…" aria-invalid={!!errors.message} aria-describedby="e-msg" />
                <p id="e-msg" className="mt-1.5 text-sm text-red-300">{errors.message}</p>
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={status === "sending"}
                className="group mt-4 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-lime px-6 text-[16px] font-semibold text-bg transition-colors hover:bg-white disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </motion.button>
              <p className="mt-3 min-h-5 text-center text-sm text-muted" aria-live="polite">
                {status === "sent" && <span className="text-lime">Thanks — your message is on its way.</span>}
                {status === "error" && <span className="text-red-300">Something went wrong. Please email {profile.email}.</span>}
                {status === "opened" && <>Your mail app should open with the message ready. If it didn't, write to <span className="text-ink">{profile.email}</span>.</>}
                {status === "idle" && <>Opens your email app with the message filled in.</>}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
