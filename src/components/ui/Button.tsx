"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  useRef,
} from "react";

type SharedProps = {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants = {
  primary:
    "bg-accent text-accent-fg hover:brightness-110 border border-transparent",
  secondary:
    "bg-bg-soft text-text border border-border hover:border-border-strong hover:bg-bg-elevated",
  ghost: "bg-transparent text-text-muted hover:text-text hover:bg-bg-soft",
  outline:
    "bg-transparent text-text border border-border-strong hover:border-accent hover:text-accent",
};

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    magnetic = false,
    className,
    children,
    ...rest
  } = props;
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-300 focus-ring disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    magnetic && "will-change-transform",
    className,
  );

  const rectRef = useRef<DOMRect | null>(null);

  const onEnter = () => {
    if (!magnetic || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = rectRef.current ?? ref.current.getBoundingClientRect();
    rectRef.current = rect;
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  };

  const onLeave = () => {
    rectRef.current = null;
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
  };

  if ("href" in props && props.href) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    const isExternal = href.startsWith("http") || href.endsWith(".pdf");
    if (isExternal) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={classes}
          onMouseEnter={onEnter}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          {...(href.endsWith(".pdf")
            ? { download: true }
            : { target: "_blank", rel: "noopener noreferrer" })}
          {...linkRest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        onMouseEnter={onEnter}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        {...linkRest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={classes}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
