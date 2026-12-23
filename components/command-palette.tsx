"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, BookOpen, Briefcase, Check, Copy, CornerDownLeft, FileText, FolderGit2,
  Github, Home, Instagram, Linkedin, Mail, Search, SunMoon, Twitter, User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getResumeUrls } from "@/lib/resume";
import { CONTACT_EMAIL, OPEN_PALETTE_EVENT, SOCIALS } from "@/lib/site";

interface Command {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Elsewhere";
  icon: React.ElementType;
  keywords?: string;
  external?: boolean;
  run: () => void;
}

/** Keyboard-first launcher: Ctrl/Cmd + K, or the search button in the top bar. */
export function CommandPalette({ showBlog }: { showBlog: boolean }) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);
  const lastFocused = React.useRef<HTMLElement | null>(null);

  const close = React.useCallback(() => setOpen(false), []);

  const commands = React.useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      router.push(href);
      close();
    };
    const visit = (href: string) => () => {
      window.open(href, "_blank", "noopener,noreferrer");
      close();
    };
    return [
      { id: "home", label: "Home", group: "Navigate", icon: Home, run: go("/") },
      { id: "about", label: "About", group: "Navigate", icon: User, keywords: "bio skills education", run: go("/about") },
      { id: "experience", label: "Experience", group: "Navigate", icon: Briefcase, keywords: "work history jobs", run: go("/experience") },
      { id: "projects", label: "Projects", group: "Navigate", icon: FolderGit2, keywords: "work portfolio", run: go("/projects") },
      ...(showBlog
        ? [{ id: "blog", label: "Blog", group: "Navigate" as const, icon: BookOpen, keywords: "blogs posts writing articles notes", run: go("/blogs") }]
        : []),
      { id: "contact", label: "Contact", group: "Navigate", icon: Mail, keywords: "message hire", run: go("/contact") },
      { id: "resume", label: "Resume", group: "Navigate", icon: FileText, keywords: "cv", run: go("/resume") },
      {
        id: "copy-email",
        label: copied ? "Email copied" : "Copy email address",
        group: "Actions",
        icon: copied ? Check : Copy,
        keywords: "mail contact",
        run: () => {
          navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => {
            setCopied(true);
            window.setTimeout(() => {
              setCopied(false);
              close();
            }, 900);
          });
        },
      },
      {
        id: "theme",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        group: "Actions",
        icon: SunMoon,
        keywords: "dark light mode appearance",
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          close();
        },
      },
      { id: "resume-open", label: "Open resume PDF", group: "Actions", icon: FileText, keywords: "cv download", external: true, run: visit(getResumeUrls().downloadUrl) },
      { id: "github", label: "GitHub", group: "Elsewhere", icon: Github, keywords: "code source", external: true, run: visit(SOCIALS.github) },
      { id: "linkedin", label: "LinkedIn", group: "Elsewhere", icon: Linkedin, external: true, run: visit(SOCIALS.linkedin) },
      { id: "twitter", label: "X (Twitter)", group: "Elsewhere", icon: Twitter, keywords: "x tweet social", external: true, run: visit(SOCIALS.twitter) },
      { id: "instagram", label: "Instagram", group: "Elsewhere", icon: Instagram, keywords: "insta social photos", external: true, run: visit(SOCIALS.instagram) },
    ];
  }, [router, close, copied, resolvedTheme, setTheme, showBlog]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcut and the open event from the navbar button
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  // Remember and restore focus; reset state each time it opens
  React.useEffect(() => {
    if (open) {
      lastFocused.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActive(0);
    } else {
      lastFocused.current?.focus?.();
    }
  }, [open]);

  React.useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[active]?.run();
    } else if (e.key === "Tab") {
      // Single focusable control: keep focus in the dialog
      e.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="absolute inset-0 bg-background/70 backdrop-blur-md" onClick={close} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Where to?"
                aria-label="Search commands"
                className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
              />
              <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>

            <div ref={listRef} data-lenis-prevent className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-muted">Nothing matches “{query}”.</p>
              )}
              {results.map((command, i) => {
                const Icon = command.icon;
                const showGroup = command.group !== lastGroup;
                lastGroup = command.group;
                return (
                  <React.Fragment key={command.id}>
                    {showGroup && <div className="eyebrow px-3 pb-1.5 pt-3">{command.group}</div>}
                    <button
                      type="button"
                      tabIndex={-1}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={command.run}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        i === active ? "bg-foreground/[0.06] text-foreground" : "text-foreground/75"
                      )}
                    >
                      <Icon className={cn("h-4 w-4 shrink-0", i === active ? "text-primary" : "text-muted")} />
                      <span className="flex-1">{command.label}</span>
                      {command.external && <ArrowUpRight className="h-3.5 w-3.5 text-muted" />}
                      {i === active && !command.external && <CornerDownLeft className="h-3.5 w-3.5 text-muted" />}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span>↑↓ to move</span>
              <span>↵ to select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
