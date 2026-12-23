"use client";

import { ArrowRight, ArrowUpRight, Cloud, Github, Gitlab, Instagram, Linkedin, Mail, Twitter, MonitorSmartphone, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { RevealText } from "@/components/reveal-text";
import { Magnetic } from "@/components/magnetic";
import { CountUp } from "@/components/count-up";
import { Spotlight } from "@/components/spotlight";
import { SignalTrace } from "@/components/signal-trace";
import { ProjectArt } from "@/components/project-art";
import { PostList } from "@/components/post-list";
import type { PostMeta } from "@/lib/posts";
import { experiences } from "@/data/experience";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import { CONTACT_EMAIL, SOCIALS } from "@/lib/site";

const socialLinks = [
  { icon: Github, href: SOCIALS.github, label: "GitHub" },
  { icon: Gitlab, href: SOCIALS.gitlab, label: "GitLab" },
  { icon: Linkedin, href: SOCIALS.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: SOCIALS.twitter, label: "X (Twitter)" },
  { icon: Instagram, href: SOCIALS.instagram, label: "Instagram" },
  { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: "Email" },
];

const metrics = [
  { to: 60, suffix: "%", label: "faster report generation on an AWS serverless pipeline" },
  { from: 20, to: 80, prefix: "20→", label: "Lighthouse score after leading the EventReply revamp" },
  { to: 10, suffix: "K+", label: "users served at 99% crash-free sessions" },
  { to: 200, prefix: "~$", label: "monthly cloud cost cut by moving SageMaker to Lambda" },
];

const caseStudyStats = [
  { value: "22", label: "Lambda functions" },
  { value: "15", label: "DynamoDB tables" },
  { value: "18", label: "players, 5 live rounds" },
  { value: "24/24", label: "phones connected in 2 s under load" },
];

const capabilities = [
  {
    icon: Smartphone,
    title: "Mobile",
    body: "Offline-first Flutter apps with Bluetooth wearables, background services and automated store releases.",
    proof: "40% faster BLE connection",
  },
  {
    icon: MonitorSmartphone,
    title: "Web",
    body: "React, Next.js and Angular front ends tuned for Core Web Vitals and accessibility.",
    proof: "Lighthouse 20 → 80",
  },
  {
    icon: Cloud,
    title: "Cloud",
    body: "AWS serverless backends on Lambda, DynamoDB and API Gateway, with KMS encryption and cost kept in check.",
    proof: "~$200 / month saved",
  },
  {
    icon: Sparkles,
    title: "AI",
    body: "LLM assistants with retrieval, where numbers are computed in code and safety rules run before any model call.",
    proof: "308-question behavioural test set",
  },
];

const stack = Object.values(skillsData as Record<string, { name: string }[]>)
  .flat()
  .map((s) => s.name);

const featuredProjects = projectsData.slice(0, 3);

const EASE = [0.16, 1, 0.3, 1] as const;

function SectionHeading({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <AnimatedSection className="mb-12 flex items-end justify-between gap-6">
      <div>
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="bg-gold h-px w-8" />
          {eyebrow}
        </p>
        <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.02em] md:text-6xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="group hidden items-center gap-1.5 pb-2 text-sm font-medium text-muted transition-colors hover:text-foreground sm:flex">
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </AnimatedSection>
  );
}

export function HomePage({ latestPosts }: { latestPosts: PostMeta[] }) {
  return (
    <div className="relative">
      {/* ---------- Hero ---------- */}
      <section className="container mx-auto px-4 pb-20 pt-14 sm:px-6 md:pt-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="soft-ping absolute inset-0 rounded-full bg-emerald-500" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="whitespace-nowrap">
              Software Engineer at <span className="font-medium text-foreground">NeuroStellar</span>
            </span>
            <span className="hidden text-foreground/20 sm:inline">·</span>
            <span className="hidden sm:inline">Chennai, India</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow mb-6"
          >
            Surya Pillutla — Full-stack engineer
          </motion.p>

          <h1 className="font-serif text-[3.4rem] leading-[0.98] tracking-[-0.025em] sm:text-7xl md:text-8xl lg:text-[7.25rem]">
            <RevealText
              delay={0.15}
              segments={[
                { text: "I build mobile, web & cloud systems that hold up" },
                { text: "in production.", className: "italic text-gold" },
              ]}
            />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
            className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end"
          >
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                Around two years shipping Flutter, React/Angular and AWS serverless products. Most recently, the
                backend, real-time layer and CircleChess integration behind a live EEG chess-tournament platform.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button asChild variant="gold" size="lg">
                    <Link href="/projects" prefetch={true} className="group">
                      View my work
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/contact" prefetch={true}>Get in touch</Link>
                  </Button>
                </Magnetic>
              </div>
            </div>

            <div className="flex items-center gap-1 md:flex-col md:items-end md:gap-3">
              <span className="eyebrow mr-2 hidden md:mr-0 md:block">Find me on</span>
              <div className="flex items-center gap-1">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface hover:text-primary"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- Stack marquee ---------- */}
      <section aria-label="Technologies I work with" className="border-y border-border py-6">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="marquee-track">
              {stack.map((name) => (
                <li key={name} className="flex items-center whitespace-nowrap font-serif text-2xl text-foreground/55 md:text-3xl">
                  <span className="px-7">{name}</span>
                  <span className="text-primary/70">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ---------- Metrics ---------- */}
      <section className="container mx-auto px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <AnimatedSection key={m.label} delay={i * 0.08}>
              <div className="border-t border-border-strong pt-6">
                <div className="font-serif text-5xl leading-none tracking-tight sm:text-6xl md:text-7xl">
                  <CountUp to={m.to} from={m.from} prefix={m.prefix} suffix={m.suffix} />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{m.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ---------- Featured case study ---------- */}
      <section className="container mx-auto px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Featured case study" title="Chess, played with brain signals" />

          <AnimatedSection>
            <Spotlight className="panel overflow-hidden rounded-3xl">
              <div className="grid lg:grid-cols-[1.15fr_1fr]">
                <div className="p-8 md:p-12">
                  <p className="eyebrow !text-primary">NeuroStellar · Orbit · October 2026</p>
                  <h3 className="mt-5 font-serif text-3xl leading-[1.1] tracking-tight md:text-[2.75rem]">
                    The backend behind a live EEG chess tournament.
                  </h3>
                  <p className="mt-5 max-w-lg leading-relaxed text-muted">
                    Players wore EEG headbands while they played. I built and ran the serverless backend that recorded
                    every round, kept the phones in sync over WebSockets, linked games through signed CircleChess
                    webhooks and turned the data into a leaderboard and per-round review.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["AWS Lambda", "DynamoDB", "WebSocket API", "SQS", "EventBridge", "Cognito", "Flutter"].map((t) => (
                      <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-foreground/70">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link href="/experience" className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Read the full story
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="relative flex flex-col justify-between border-t border-border bg-surface-2/40 lg:border-l lg:border-t-0">
                  <div className="px-8 pt-8 md:px-10 md:pt-10">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow">Signal · live round</span>
                      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        0 Lambda errors
                      </span>
                    </div>
                    <SignalTrace className="mt-6 h-24 w-full text-primary" />
                  </div>
                  <dl className="mt-8 grid grid-cols-2 gap-px border-t border-border bg-border">
                    {caseStudyStats.map((s) => (
                      <div key={s.label} className="bg-surface p-6 md:p-7">
                        <dt className="sr-only">{s.label}</dt>
                        <dd>
                          <span className="block font-serif text-4xl leading-none tracking-tight md:text-5xl">{s.value}</span>
                          <span className="mt-2 block text-xs leading-relaxed text-muted">{s.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Spotlight>
          </AnimatedSection>
        </div>
      </section>

      {/* ---------- Capabilities ---------- */}
      <section className="container mx-auto px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="What I do" title="One engineer, the whole stack" href="/about" linkLabel="More about me" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.07} className="h-full">
                <Spotlight className="panel flex h-full flex-col rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary-soft">
                    <c.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.body}</p>
                  <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-primary">{c.proof}</p>
                </Spotlight>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Experience preview ---------- */}
      <section className="container mx-auto px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Experience" title="Where I've worked" href="/experience" linkLabel="Full history" />

          <div className="border-t border-border">
            {experiences.map((exp, i) => (
              <AnimatedSection key={exp.role + exp.company} delay={i * 0.05}>
                <Link
                  href="/experience"
                  className="group relative isolate grid grid-cols-1 gap-1 border-b border-border py-7 transition-[padding] duration-500 ease-out hover:px-4 sm:grid-cols-[3rem_1fr_auto_1.5rem] sm:items-baseline sm:gap-6"
                >
                  <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-primary-soft to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="eyebrow hidden sm:block">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="font-serif text-2xl transition-colors group-hover:text-primary md:text-3xl">
                      {exp.role}
                    </span>
                    <span className="text-muted"> — {exp.company}</span>
                  </div>
                  <span className="eyebrow !tracking-[0.08em]">{exp.duration}</span>
                  <ArrowUpRight className="hidden h-4 w-4 self-center text-muted opacity-0 transition-all duration-300 group-hover:text-primary group-hover:opacity-100 sm:block" />
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Selected projects ---------- */}
      <section className="container mx-auto px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Selected work" title="Things I've built" href="/projects" linkLabel="All projects" />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredProjects.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.08} className="h-full">
                <Spotlight className="panel group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-500 hover:-translate-y-1">
                  <ProjectArt seed={i} className="h-40" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="eyebrow">0{i + 1}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <h3 className="font-serif text-[1.7rem] leading-[1.15]">
                      <a
                        href={p.liveUrl ?? "/projects"}
                        target={p.liveUrl ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {p.title}
                      </a>
                    </h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">{p.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                      {p.techStack.slice(0, 4).map((t) => (
                        <span key={t} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-foreground/70">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Spotlight>
              </AnimatedSection>
            ))}
          </div>

          <Link href="/projects" className="mt-8 flex items-center justify-center gap-1.5 text-sm font-medium text-muted sm:hidden">
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ---------- Latest posts ---------- */}
      {latestPosts.length > 0 && (
        <section className="container mx-auto px-4 pb-28 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Blog" title="Notes from the work" href="/blogs" linkLabel="All posts" />
            <PostList posts={latestPosts} heading="h3" />
            <Link href="/blogs" className="mt-8 flex items-center justify-center gap-1.5 text-sm font-medium text-muted sm:hidden">
              All posts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* ---------- Closing CTA ---------- */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-6xl">
          <div className="panel relative overflow-hidden rounded-[2rem] px-8 py-20 text-center md:px-16 md:py-28">
            <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-[rgb(var(--glow)/0.2)] blur-3xl" />
            <div aria-hidden className="hairline absolute inset-x-0 top-0" />
            <p className="eyebrow relative mb-6">Open to conversations</p>
            <h2 className="relative font-serif text-5xl leading-[1] tracking-[-0.02em] md:text-7xl">
              Have something <em className="text-gold">worth building?</em>
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-lg text-muted">
              Always happy to talk about products, roles or collaborations. Tell me what you&apos;re working on.
            </p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-3">
              <Magnetic>
                <Button asChild variant="gold" size="lg">
                  <Link href="/contact" prefetch={true} className="group">
                    Start a conversation
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild variant="outline" size="lg">
                  <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </Magnetic>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
