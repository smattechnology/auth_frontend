import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "default" | "muted" | "small" | "caption";
}

export function Text({ className, variant = "default", ...props }: TextProps) {
  const variants = {
    default: "text-sm text-foreground",
    muted: "text-sm text-muted-foreground",
    small: "text-xs text-foreground",
    caption: "text-xs text-muted-foreground uppercase tracking-wide",
  };

  return (
    <p className={cn(variants[variant], className)} {...props}>
      {props.children}
    </p>
  );
}
