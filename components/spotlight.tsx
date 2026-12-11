"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Container whose gold highlight follows the pointer (see .spotlight in globals.css). */
export function Spotlight({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div onPointerMove={onPointerMove} className={cn("spotlight", className)} {...props}>
      {children}
    </div>
  );
}
