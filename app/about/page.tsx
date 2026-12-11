"use client";

import { GraduationCap, Code, Award, Calendar, Rocket, Zap, Briefcase } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedInView } from "@/components/animated-in-view";
import { Timeline, TimelineItemData } from "@/components/ui/timeline";
import skillsData from "@/data/skills.json";
import Image from "next/image";
import { CountUp } from "@/components/count-up";

const stats = [
  { label: "Years of Experience", value: 2, icon: Calendar },
  { label: "Projects Completed", value: 10, icon: Code },
  { label: "Technologies Mastered", value: 15, icon: Award },
];

const education = [
  {
    year: "2020-2024",
    degree: "Bachelor of Technology in Computer Science",
    institution: "Vasireddy Venkatadri Institute of Technology (VVIT), Guntur",
    description:
      "Coursework in data structures and algorithms, DBMS, OOP, operating systems and computer networks.",
  },
];

const timeline = [
  {
    year: "2023",
    title: "Started Web Development Journey",
    description: "Began learning HTML, CSS, and JavaScript fundamentals",
    icon: Code,
  },
  {
    year: "2024",
    title: "Mastered Frontend Frameworks",
    description: "Deep dive into Angular, React, and Next.js",
    icon: Rocket,
  },
  {
    year: "2025",
    title: "Performance Optimization Expert",
    description:
      "Specialized in optimizing web applications for speed and efficiency",
    icon: Zap,
  },
  {
    year: "2026",
    title: "Joined NeuroStellar",
    description: "Software Engineer working on Flutter, AWS serverless pipelines, KMS encryption and BLE integration.",
    icon: Briefcase,
  },
  {
    year: "Oct 2026",
    title: "Ran a Live Tournament Platform",
    description: "Built and operated the backend, WebSocket layer and CircleChess integration for a 5-round, 18-player brain-signal chess event, then analysed data loss and AWS cost afterwards.",
    icon: Briefcase,
  },
];

const skillCategories = [
  { key: "frontend", title: "Frontend & Mobile" },
  { key: "backend", title: "Backend & Data" },
  { key: "tools", title: "Cloud & DevOps" },
  { key: "other", title: "Practices & Other" },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="About"
        title="A bit about me"
        subtitle="Full-stack engineer who cares about systems that keep working after launch day."
      />

      {/* Bio */}
      <AnimatedInView className="mx-auto mb-6 max-w-5xl">
        <Card className="relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[rgb(var(--glow)/0.14)] blur-3xl" />
          <div className="relative flex flex-col items-center gap-10 md:flex-row md:items-start">
            <div className="shrink-0 text-center">
              <div className="bg-gold mx-auto w-fit rounded-full p-px shadow-[0_20px_50px_-20px_rgb(var(--glow)/0.6)]">
                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-surface font-serif text-6xl">
                  <span className="text-gold">SP</span>
                </div>
              </div>
              <h2 className="mt-5 font-serif text-3xl leading-tight">Surya Pillutla</h2>
              <p className="eyebrow mt-2">Software Engineer · NeuroStellar</p>
            </div>
            <div className="flex-1 space-y-5 text-center md:text-left">
              <p className="font-serif text-2xl leading-snug text-foreground md:text-[1.75rem]">
                Full-stack engineer with ~2 years of experience building and shipping production systems across
                Flutter, React/Angular, Node.js/NestJS and AWS/GCP.
              </p>
              <p className="leading-relaxed text-muted">
                I use AI-assisted tools (Claude Code, Cursor) to accelerate delivery. At NeuroStellar I built the serverless backend, WebSocket layer and CircleChess integration behind a live EEG chess-tournament platform, architected a KMS-backed encryption system for sensitive health data, and cut cloud costs by ~$200/month. Earlier, I took EventReply from a ~20% to 80% Lighthouse score and kept 10K+ user apps at 99% crash-free sessions.
              </p>
              <p className="leading-relaxed text-muted">
                My journey in development started with a curiosity about how websites work, and it has grown into a career focused on clean architecture, performance optimization, and great user experience. I enjoy solving complex problems, designing efficient systems, and turning ideas into reliable, production-ready applications.
              </p>
            </div>
          </div>
        </Card>
      </AnimatedInView>

      {/* Stats */}
      <div className="mx-auto mb-28 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <AnimatedInView key={stat.label} delay={index * 0.08}>
              <Card hover className="flex h-full items-center gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary-soft">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-serif text-5xl leading-none">
                    <CountUp to={stat.value} suffix="+" />
                  </div>
                  <div className="eyebrow mt-2">{stat.label}</div>
                </div>
              </Card>
            </AnimatedInView>
          );
        })}
      </div>

      {/* Skills */}
      <div className="mx-auto mb-28 max-w-5xl">
        <SectionHeader
          size="section"
          eyebrow="Toolkit"
          title="Skills & technologies"
          subtitle="What I reach for when building mobile, web and cloud systems."
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => {
            const skills = (skillsData as any)[category.key] || [];
            return (
              <AnimatedInView key={category.key} delay={categoryIndex * 0.08}>
                <Card hover className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-baseline justify-between gap-3">
                      {category.title}
                      <span className="eyebrow">{String(skills.length).padStart(2, "0")}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill: any) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
                        >
                          <Image src={skill.logo} alt="" width={16} height={16} className={`inline-block ${skill.invertInDark ? "dark:invert" : ""}`} unoptimized />
                          <span className="text-xs font-medium sm:text-sm">{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedInView>
            );
          })}
        </div>
      </div>

      {/* Education */}
      <div className="mx-auto mb-28 max-w-5xl">
        <SectionHeader size="section" eyebrow="Education" title="Where I studied" />
        <div className="space-y-5">
          {education.map((edu, index) => (
            <AnimatedInView key={index} delay={index * 0.1}>
              <Card hover className="p-8">
                <div className="flex flex-col items-start gap-5 sm:flex-row">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary-soft">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="eyebrow mb-2 !text-primary">{edu.year}</div>
                    <h3 className="font-serif text-3xl leading-tight">{edu.degree}</h3>
                    <p className="mt-2 font-medium text-foreground/80">{edu.institution}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{edu.description}</p>
                  </div>
                </div>
              </Card>
            </AnimatedInView>
          ))}
        </div>
      </div>

      {/* Journey */}
      <div className="mx-auto max-w-5xl">
        <SectionHeader size="section" eyebrow="Journey" title="How I got here" />
        <Timeline items={timeline.map((item, index) => ({
          id: index,
          date: item.year,
          title: item.title,
          description: item.description,
          icon: item.icon,
        })) as TimelineItemData[]} />
      </div>
    </div>
  );
}
