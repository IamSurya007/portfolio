"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Home, User, Briefcase, FolderGit2, Mail, ArrowUpRight, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { getResumeUrls } from "@/lib/resume";
import { OPEN_PALETTE_EVENT } from "@/lib/site";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/contact", label: "Contact", icon: Mail },
];

const glass =
  "border border-border bg-background/65 backdrop-blur-xl shadow-[0_1px_0_0_rgb(255_255_255/0.04)_inset,0_10px_30px_-12px_rgb(0_0_0/0.35)]";

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  // The tab the user just clicked. The pill moves to it at once instead of waiting
  // for the next page to load, then pathname takes over once navigation lands.
  const [pendingHref, setPendingHref] = React.useState<string | null>(null);
  const [settledPath, setSettledPath] = React.useState(pathname);
  if (settledPath !== pathname) {
    setSettledPath(pathname);
    setPendingHref(null);
  }
  const { downloadUrl } = getResumeUrls();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const current = pendingHref ?? pathname;
  const activeHref =
    navItems.find((item) => current === item.href || (item.href !== "/" && current?.startsWith(item.href)))?.href ?? null;

  // The active pill is placed from the tab's offset inside the dock. Offsets don't change
  // with page scroll, so the slide can't be thrown off by the scroll reset on navigation.
  const navRef = React.useRef<HTMLElement>(null);
  const tabRefs = React.useRef(new Map<string, HTMLAnchorElement>());
  const [pill, setPill] = React.useState<{ x: number; width: number } | null>(null);

  React.useLayoutEffect(() => {
    const measure = () => {
      const tab = activeHref ? tabRefs.current.get(activeHref) : undefined;
      setPill(tab ? { x: tab.offsetLeft, width: tab.offsetWidth } : null);
    };
    measure();
    // Re-measure when tab widths change: labels appear at the sm breakpoint, fonts load.
    const observer = new ResizeObserver(measure);
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [activeHref]);

  /** Switches theme with a circular reveal from the button where the browser supports it. */
  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
    root.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);
    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      // next-themes applies the class in an effect; set it now so the snapshot is right.
      root.classList.remove("light", "dark");
      root.classList.add(next);
    });
  };

  return (
    <>
      {/* Top bar */}
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="container mx-auto flex items-center justify-between">
          <Link
            href="/"
            aria-label="Surya Pillutla, home"
            className={cn("group pointer-events-auto flex items-center gap-3 rounded-full p-1.5 sm:pr-4", glass)}
          >
            <span className="bg-gold flex h-8 w-8 items-center justify-center rounded-full font-serif text-lg leading-none transition-transform duration-500 group-hover:rotate-[360deg]">
              S
            </span>
            <span className="hidden font-serif text-[20px] leading-none sm:inline">Surya Pillutla</span>
          </Link>

          <div className={cn("pointer-events-auto flex items-center gap-1 rounded-full p-1", glass)}>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
              className="flex h-8 items-center gap-2 rounded-full px-2.5 text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
              aria-label="Open command palette"
            >
              <Search className="h-4 w-4" />
              <kbd className="hidden rounded border border-border px-1.5 font-mono text-[10px] leading-5 sm:inline">Ctrl K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
              aria-label="Toggle theme"
            >
              {mounted && (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? "dark" : "light"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </motion.span>
                </AnimatePresence>
              )}
            </button>

            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen flex h-8 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Bottom dock */}
      {/* On phones the dock spans the screen with icon-over-label tabs, sized to
          their labels so "Experience" gets the same side padding as "Home"; from sm up it's a compact pill. */}
      <div className="pointer-events-none fixed bottom-3 left-0 right-0 z-50 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:px-4 sm:pb-0">
        <motion.nav
          aria-label="Primary"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          ref={navRef}
          className={cn(
            "pointer-events-auto relative flex w-full max-w-md items-center gap-0.5 rounded-full p-1 sm:w-auto sm:max-w-none sm:gap-1 sm:p-1.5",
            glass
          )}
        >
          {pill && (
            <motion.span
              aria-hidden
              className="absolute inset-y-1 left-0 rounded-full border border-border-strong sm:inset-y-1.5 bg-surface-2"
              // Placed instantly when it first appears; slides on every later change.
              initial={false}
              animate={{ x: pill.x, width: pill.width }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <span className="bg-gold absolute -bottom-px left-1/2 h-px w-6 -translate-x-1/2" />
            </motion.span>
          )}
          {navItems.map((item) => {
            const isActive = item.href === activeHref;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                ref={(node) => {
                  if (node) tabRefs.current.set(item.href, node);
                  else tabRefs.current.delete(item.href);
                }}
                href={item.href}
                prefetch={true}
                onClick={(e) => {
                  // Leave new-tab and modified clicks to the browser.
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  if (item.href !== pathname) setPendingHref(item.href);
                }}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex h-11 min-w-0 flex-auto flex-col items-center justify-center gap-1 rounded-full px-0.5 font-medium transition-colors duration-200 sm:h-auto sm:flex-none sm:flex-row sm:gap-2 sm:px-4 sm:py-2 sm:text-sm",
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                )}
              >
                <Icon className={cn("relative z-10 h-[18px] w-[18px] sm:h-4 sm:w-4", isActive && "text-primary")} />
                <span className="relative z-10 max-w-full truncate text-[10px] leading-none tracking-tight sm:text-sm sm:tracking-normal sm:leading-normal">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </motion.nav>
      </div>
    </>
  );
}
