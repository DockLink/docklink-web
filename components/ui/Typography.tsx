import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export type HeadingSize = "display" | "1" | "2" | "3" | "4";

// Mobile-first: each size steps up at sm / lg. All headings are Geist 600, sentence case.
// Letter spacing tightens with size (set per step in the @theme type scale).
// Display is the home hero's alone; page titles and section headings sit one step below it.
const headingSizes: Record<HeadingSize, string> = {
  display: "text-4xl sm:text-5xl lg:text-6xl",
  // 36 / 60 / 68px: between the scale's 5xl and 6xl, so it stays clearly below display
  "1": "text-[2.25rem] leading-[2.625rem] tracking-[-0.025em] sm:text-5xl lg:text-[4.25rem] lg:leading-[4.5rem] lg:tracking-[-0.032em]",
  "2": "text-3xl sm:text-4xl lg:text-5xl",
  "3": "text-xl sm:text-2xl",
  "4": "text-lg",
};

const defaultSize: Record<1 | 2 | 3 | 4, HeadingSize> = { 1: "1", 2: "2", 3: "3", 4: "4" };

type HeadingProps = Omit<ComponentProps<"h2">, "children"> & {
  /** Document outline level. Keep levels in order; style with `size`. */
  level: 1 | 2 | 3 | 4;
  size?: HeadingSize;
  onNavy?: boolean;
  /** Render as <p> with the heading's look: for a visual copy of a heading that already exists in the HTML */
  as?: "p";
  children: ReactNode;
};

export function Heading({ level, size, onNavy, as, className, children, ...rest }: HeadingProps) {
  const Tag = as ?? (`h${level}` as "h1" | "h2" | "h3" | "h4");
  return (
    <Tag
      className={cn(
        "font-display font-semibold",
        headingSizes[size ?? defaultSize[level]],
        onNavy ? "text-on-navy" : "text-ink",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export type TextVariant = "lead" | "body" | "small";

const textVariants: Record<TextVariant, string> = {
  lead: "text-lg sm:text-xl text-muted",
  body: "text-base text-ink-2",
  small: "text-sm text-muted",
};

type TextProps = Omit<ComponentProps<"p">, "children"> & {
  variant?: TextVariant;
  as?: "p" | "span" | "div";
  onNavy?: boolean;
  children: ReactNode;
};

export function Text({ variant = "body", as: Tag = "p", onNavy, className, children, ...rest }: TextProps) {
  return (
    <Tag className={cn(textVariants[variant], onNavy && "text-on-navy-muted", "max-w-prose", className)} {...rest}>
      {children}
    </Tag>
  );
}
