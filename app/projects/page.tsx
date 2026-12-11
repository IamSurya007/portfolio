"use client";

import { ArrowUpRight, Github, Lock } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import projectsData from "@/data/projects.json";
import { AnimatedInView } from "@/components/animated-in-view";
import { Spotlight } from "@/components/spotlight";
import { ProjectArt } from "@/components/project-art";
import { cn } from "@/lib/utils";

type Project = (typeof projectsData)[number];

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="relative z-10 flex items-center gap-1.5">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
        >
          <Github className="h-4 w-4" />
        </a>
      )}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live site`}
          className="flex h-9 items-center gap-1 rounded-full border border-primary/30 bg-primary-soft px-3.5 text-sm font-medium text-primary transition-colors hover:border-primary/60"
        >
          Live
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      ) : (
        <span className="flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-xs text-muted">
          <Lock className="h-3 w-3" />
          Private client work
        </span>
      )}
    </div>
  );
}

function TechList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((tech) => (
        <span key={tech} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-foreground/70">
          {tech}
        </span>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  const [lead, ...rest] = projectsData;

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        subtitle="Personal products, client work and experiments, from finance apps with RAG search to production event platforms."
      />

      <div className="mx-auto max-w-6xl">
        {/* Lead project */}
        <AnimatedInView className="mb-5">
          <Spotlight className="panel group grid overflow-hidden rounded-3xl md:grid-cols-2">
            <ProjectArt seed={0} className="min-h-56 md:min-h-[22rem]" />
            <div className="flex flex-col p-8 md:p-10">
              <div className="mb-8 flex items-center justify-between">
                <span className="eyebrow !text-primary">01 · Latest</span>
                <ProjectLinks project={lead} />
              </div>
              <h2 className="font-serif text-4xl leading-[1.08] md:text-5xl">{lead.title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{lead.description}</p>
              <div className="mt-auto pt-8">
                <TechList items={lead.techStack} />
              </div>
            </div>
          </Spotlight>
        </AnimatedInView>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, index) => (
            <AnimatedInView key={project.id} delay={(index % 3) * 0.07} className="h-full">
              <Spotlight
                className={cn(
                  "panel group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-500 hover:-translate-y-1"
                )}
              >
                <ProjectArt seed={index + 1} className="h-36" />
                <article className="flex flex-1 flex-col p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="eyebrow">{String(index + 2).padStart(2, "0")}</span>
                    <ProjectLinks project={project} />
                  </div>
                  <h2 className="font-serif text-[1.7rem] leading-[1.15]">{project.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-auto pt-6">
                    <TechList items={project.techStack} />
                  </div>
                </article>
              </Spotlight>
            </AnimatedInView>
          ))}
        </div>
      </div>
    </div>
  );
}
