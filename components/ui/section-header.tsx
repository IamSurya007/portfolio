"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Small mono label above the title, e.g. "02 — Experience". */
  eyebrow?: string;
  align?: "center" | "left";
  /** "page" is the large opening header of a route; "section" sits inside a page. */
  size?: "page" | "section";
  className?: string;
}

export function SectionHeader({ title, subtitle, eyebrow, align = "center", size = "page", className }: SectionHeaderProps) {
  const centered = align === "center";
  const Heading = size === "page" ? "h1" : "h2";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(size === "page" ? "mb-16 pt-6 md:pt-10" : "mb-12", centered ? "text-center" : "text-left", className)}
    >
      {eyebrow && (
        <div className={cn("eyebrow mb-5 flex items-center gap-3", centered && "justify-center")}>
          <span className="bg-gold h-px w-8" />
          {eyebrow}
          {centered && <span className="bg-gold h-px w-8" />}
        </div>
      )}
      <Heading
        className={cn(
          "font-serif leading-[1.02] tracking-[-0.02em] text-foreground",
          size === "page" ? "text-5xl sm:text-6xl md:text-7xl" : "text-4xl md:text-5xl"
        )}
      >
        {title}
      </Heading>
      {subtitle && (
        <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed text-muted", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
