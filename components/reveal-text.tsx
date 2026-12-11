"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface RevealSegment {
  text: string;
  className?: string;
}

interface RevealTextProps {
  segments: RevealSegment[];
  delay?: number;
  stagger?: number;
}

/** Headline reveal: each word rises out of its own mask, so it works at any line wrap. */
export function RevealText({ segments, delay = 0, stagger = 0.05 }: RevealTextProps) {
  let index = 0;

  return (
    <>
      {segments.map((segment, s) =>
        segment.text.split(" ").map((word, w) => {
          const i = index++;
          return (
            <Fragment key={`${s}-${w}`}>
              <span className="-mx-[0.07em] -mb-[0.16em] inline-block overflow-hidden px-[0.07em] pb-[0.16em] align-bottom">
                <motion.span
                  className={cn("inline-block", segment.className)}
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger }}
                >
                  {word}
                </motion.span>
              </span>{" "}
            </Fragment>
          );
        })
      )}
    </>
  );
}
