import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, profile } from "../data/profile";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-lime"
        style={{ scaleX: progress }}
      />
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1240px] items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
            scrolled ? "glass shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]" : "border border-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 rounded-full pr-2" aria-label="Back to top">
            <span className="grid size-9 place-items-center rounded-full bg-lime font-mono text-[13px] font-bold text-bg transition-transform duration-500 group-hover:rotate-[360deg]">
              A_
            </span>
            <span className="font-display text-[15px] font-semibold">
              {profile.firstName} {profile.lastName}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`relative isolate block rounded-full px-4 py-2 text-[14px] transition-colors ${
                    active === n.id ? "text-bg" : "text-muted hover:text-ink"
                  }`}
                  aria-current={active === n.id ? "true" : undefined}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          {/* <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-full border border-line-strong px-4 py-2 text-[14px] transition-colors hover:border-lime hover:text-lime md:block"
          >
            Hire me
          </a> */}


          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pt-28 pb-10 md:hidden"
          >
            <ul className="space-y-2">
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2 font-display text-5xl font-semibold"
                  >
                    <span className="font-mono text-sm text-lime">cd</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="font-mono text-sm text-muted">{profile.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
