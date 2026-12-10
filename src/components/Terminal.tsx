import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { profile, projects, skillGroups, interests } from "../data/profile";

type Line = { id: number; node: ReactNode };

const COMMANDS = [
  "help", "whoami", "ls", "projects", "skills", "education", "contact",
  "github", "linkedin", "cd", "clear", "history", "echo", "date",
  "./philosophers", "sudo hire-asmae",
] as const;

const SECTIONS = ["about", "skills", "work", "journey", "contact"];

let uid = 0;
const P = () => (
  <span>
    <span className="text-lime">asmae@1337</span>
    <span className="text-faint">:</span>
    <span className="text-sky-300">~</span>
    <span className="text-faint">$ </span>
  </span>
);

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">
    {children}
  </a>
);

function run(raw: string, history: string[]): ReactNode | "clear" {
  const input = raw.trim();
  const [cmd, ...args] = input.split(/\s+/);
  const arg = args.join(" ");

  switch (cmd) {
    case "":
      return null;
    case "help":
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
          {[
            ["whoami", "who is Asmae"],
            ["projects", "list featured projects"],
            ["skills", "technical skills"],
            ["education", "academic path"],
            ["contact", "how to reach me"],
            ["cd <section>", SECTIONS.join(" · ")],
            ["./philosophers", "run a tiny simulation"],
            ["clear", "clear the screen"],
          ].map(([c, d]) => (
            <div key={c} className="contents">
              <span className="text-lime">{c}</span>
              <span className="text-muted">{d}</span>
            </div>
          ))}
          <span className="col-span-2 mt-1 text-faint">Tip: Tab completes, ↑ ↓ walk history.</span>
        </div>
      );
    case "whoami":
      return (
        <div className="space-y-1">
          <p><span className="text-ink">{profile.firstName} {profile.lastName}</span> — {profile.title}, {profile.school}.</p>
          <p className="text-muted">Into {interests.join(", ").toLowerCase()}.</p>
        </div>
      );
    case "ls":
      if (arg === "projects" || arg === "projects/")
        return <p className="flex flex-wrap gap-x-5">{projects.map((p) => <span key={p.id} className="text-sky-300">{p.id}/</span>)}</p>;
      return (
        <p className="flex flex-wrap gap-x-5">
          {SECTIONS.map((s) => <span key={s} className="text-sky-300">{s}/</span>)}
          <span>README.md</span>
        </p>
      );
    case "cat":
      if (arg.toLowerCase().startsWith("readme")) return <p>{profile.summary}</p>;
      return <p className="text-red-300">cat: {arg || "missing operand"}: No such file or directory</p>;
    case "projects":
      return (
        <div className="space-y-0.5">
          {projects.map((p) => (
            <p key={p.id}>
              <span className="inline-block w-36 text-lime">{p.name}</span>
              <span className="text-muted">{p.stack.slice(0, 3).join(", ")}</span>
            </p>
          ))}
          <p className="pt-1 text-faint">→ cd work to read the case studies</p>
        </div>
      );
    case "skills":
      return (
        <div className="space-y-0.5">
          {skillGroups.filter((g) => !g.placeholder).map((g) => (
            <p key={g.id}>
              <span className="text-lime">{g.label}:</span>{" "}
              <span className="text-muted">{g.skills.map((s) => s.name).join(", ")}</span>
            </p>
          ))}
        </div>
      );
    case "education":
      return (
        <div className="space-y-0.5 text-muted">
          <p><span className="text-lime">now</span>  1337 Coding School (42 Network)</p>
          <p><span className="text-lime">2022</span> Specialized Technician, Computer Development — ISGI</p>
          <p><span className="text-lime">2020</span> Economics &amp; Management — FSJES</p>
          <p><span className="text-lime">2018</span> Bachelor of Physical Sciences</p>
        </div>
      );
    case "contact":
      return (
        <div className="space-y-0.5">
          <p>email    <A href={`mailto:${profile.email}`}>{profile.email}</A></p>
          <p>github   <A href={profile.links.github}>{profile.links.githubHandle}</A></p>
          <p>linkedin <A href={profile.links.linkedin}>{profile.links.linkedinHandle}</A></p>
        </div>
      );
    case "github":
      return <A href={profile.links.github}>{profile.links.github}</A>;
    case "linkedin":
      return <A href={profile.links.linkedin}>{profile.links.linkedin}</A>;
    case "cd": {
      const target = arg.replace(/[/~.]/g, "");
      if (!target) return <p className="text-muted">Already home.</p>;
      if (SECTIONS.includes(target)) {
        setTimeout(() => scrollTo(target), 250);
        return <p className="text-muted">→ /{target}</p>;
      }
      return <p className="text-red-300">cd: no such file or directory: {arg}</p>;
    }
    case "history":
      return <div>{history.map((h, i) => <p key={i}><span className="inline-block w-8 text-faint">{i + 1}</span>{h}</p>)}</div>;
    case "echo":
      return <p>{arg}</p>;
    case "date":
      return <p>{new Date().toString()}</p>;
    case "clear":
      return "clear";
    case "./philosophers": {
      const states = ["has taken a fork", "has taken a fork", "is eating", "is sleeping", "is thinking"];
      const rows: string[] = [];
      let t = 0;
      for (let i = 0; i < 8; i++) {
        const id = (i % 5) + 1;
        rows.push(`${String(t).padStart(4, " ")}  ${id} ${states[i % states.length]}`);
        t += 50 + ((i * 37) % 90);
      }
      return (
        <div>
          {rows.map((r, i) => <p key={i} className="whitespace-pre text-muted">{r}</p>)}
          <p className="text-lime">No philosopher died. No deadlock. ✓</p>
        </div>
      );
    }
    case "sudo":
      if (arg.startsWith("hire")) {
        setTimeout(() => scrollTo("contact"), 600);
        return <p className="text-lime">[sudo] permission granted. Opening a channel to Asmae…</p>;
      }
      return <p className="text-red-300">asmae is not in the sudoers file. Nice try.</p>;
    case "rm":
      return <p className="text-red-300">rm: refusing to delete a portfolio this good.</p>;
    default:
      return <p className="text-red-300">minishell: command not found: {cmd} <span className="text-faint">— try “help”</span></p>;
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [booted, setBooted] = useState(false);
  const [hist, setHist] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // boot sequence: compile & run the portfolio
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const boot: ReactNode[] = [
      <span><P />make</span>,
      <span className="text-faint">c++ -Wall -Wextra -Werror -std=c++98 portfolio.cpp -o portfolio</span>,
      <span><P />./portfolio</span>,
      <span>Hi, I'm <span className="text-lime">Asmae</span>. I build software from the system up to the browser.</span>,
      <span className="text-muted">Type <span className="text-lime">help</span> to look around, or try <span className="text-lime">whoami</span>.</span>,
    ];
    if (reduce) {
      setLines(boot.map((node) => ({ id: uid++, node })));
      setBooted(true);
      return;
    }
    const timers = boot.map((node, i) =>
      setTimeout(() => {
        setLines((l) => [...l, { id: uid++, node }]);
        if (i === boot.length - 1) setBooted(true);
      }, 500 + i * 380),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const submit = (cmd: string) => {
    const nextHist = cmd.trim() ? [...hist, cmd.trim()] : hist;
    const out = run(cmd, nextHist);
    if (out === "clear") {
      setLines([]);
    } else {
      setLines((l) => [
        ...l,
        { id: uid++, node: <span><P />{cmd}</span> },
        ...(out ? [{ id: uid++, node: out }] : []),
      ]);
    }
    setHist(nextHist);
    setHIdx(-1);
    setValue("");
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit(value);
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!hist.length) return;
      const i = hIdx === -1 ? hist.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(i);
      setValue(hist[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIdx === -1) return;
      const i = hIdx + 1;
      if (i >= hist.length) { setHIdx(-1); setValue(""); }
      else { setHIdx(i); setValue(hist[i]); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const v = value.trim();
      if (v.startsWith("cd ")) {
        const m = SECTIONS.find((s) => s.startsWith(v.slice(3)));
        if (m) setValue(`cd ${m}`);
        return;
      }
      const m = COMMANDS.find((c) => c.startsWith(v));
      if (m && v) setValue(m);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const quick = ["whoami", "projects", "skills", "./philosophers", "sudo hire-asmae"];

  return (
    <div
      className="glass relative overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-faint">minishell — asmae@1337: ~</span>
      </div>

      <div
        ref={bodyRef}
        className="h-[300px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed text-ink sm:h-[340px] sm:px-5 sm:text-[13.5px]"
        role="log"
        aria-live="polite"
        aria-label="Interactive terminal output"
      >
        {lines.map((l) => (
          <div key={l.id} className="mb-1.5 break-words">{l.node}</div>
        ))}
        {booted && (
          <label className="flex items-center">
            <P />
            <span className="sr-only">Terminal command</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              className="w-full flex-1 bg-transparent text-[16px] text-ink caret-lime outline-none focus-visible:outline-none sm:text-[13.5px]"
              aria-label="Type a terminal command"
            />
          </label>
        )}
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-line px-4 py-3">
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            onClick={(e) => { e.stopPropagation(); booted && submit(q); }}
            className="shrink-0 rounded-md border border-line px-2.5 py-1.5 font-mono text-[12px] text-muted transition-colors hover:border-lime/50 hover:text-lime"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
