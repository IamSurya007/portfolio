"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, SOCIALS } from "@/lib/site";
import { getResumeUrls } from "@/lib/resume";

const pages = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const formatChennaiTime = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

const subscribeToClock = (onTick: () => void) => {
  const id = window.setInterval(onTick, 30_000);
  return () => window.clearInterval(id);
};

/** Current time in Chennai; null on the server so the markup hydrates cleanly. */
function useChennaiTime() {
  return useSyncExternalStore(subscribeToClock, formatChennaiTime, () => null);
}

export function Footer({ showBlog }: { showBlog: boolean }) {
  const time = useChennaiTime();
  const { downloadUrl } = getResumeUrls();

  const elsewhere = [
    { href: SOCIALS.github, label: "GitHub" },
    { href: SOCIALS.linkedin, label: "LinkedIn" },
    { href: SOCIALS.gitlab, label: "GitLab" },
    { href: SOCIALS.twitter, label: "X (Twitter)" },
    { href: SOCIALS.instagram, label: "Instagram" },
    { href: downloadUrl, label: "Resume" },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border">
      <div className="container mx-auto px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              Built with care,
              <br />
              <em className="text-gold">shipped to last.</em>
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              {CONTACT_EMAIL}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Pages</p>
            <ul className="space-y-2.5 text-sm">
              {pages.filter((p) => showBlog || p.href !== "/blogs").map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-foreground/80 transition-colors hover:text-primary">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2.5 text-sm">
              {elsewhere.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-xs text-muted">
          <span>© {new Date().getFullYear()} Surya Pillutla</span>
          <span className="flex items-center gap-2 font-mono tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Chennai, India{time && <span>· {time} IST</span>}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Oversized signature; purely decorative */}
      <div
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap pb-24 text-center font-serif text-[19vw] leading-[0.8] tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_var(--border-strong)] [mask-image:linear-gradient(to_bottom,#000_10%,transparent_95%)]"
      >
        Surya Pillutla
      </div>
    </footer>
  );
}
