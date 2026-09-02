"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentPropsWithoutRef } from "react";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

type Variant = "filled" | "outline" | "bare";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

// variant="filled" renders the liquid-metal shader button (see below) —
// a deliberate, explicit override of /CLAUDE.md non-negotiables #5 (no
// shadows) and #7 (one bare/outlined filled surface), requested directly
// by the client. Keep using "outline"/"bare" for every non-primary action.
const base =
  "voice-label inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3.5 text-label transition-[color,background-color,border-color,transform] duration-300 ease-[var(--ease-mass)] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  filled: "rounded-[var(--radius-pill)] bg-cream text-shadow hover:bg-cream/85",
  outline: "rounded-[var(--radius-outline)] border border-border text-cream hover:border-cream",
  bare: "text-cream/80 hover:text-cream",
};

export default function Button({ variant = "outline", className = "", children, ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const router = useRouter();

  // The primary CTA (variant="filled") renders as the liquid-metal shader
  // button instead of a plain pill. It only takes a plain-text label, so
  // non-string children fall back to the outline treatment below.
  if (variant === "filled" && typeof children === "string") {
    const label = children;
    if (props.href) {
      const { href } = props as ButtonAsLink;
      const external = /^https?:\/\//.test(href) || href.startsWith("tel:") || href.startsWith("mailto:");
      return (
        <span className={className}>
          <LiquidMetalButton
            label={label}
            // External (tel:/mailto:/http(s)) targets now render as a real
            // <a href> inside LiquidMetalButton, so navigation happens
            // natively — no more forcing it via window.location.href,
            // which would double-navigate. Internal routes still don't
            // get a real href here (LiquidMetalButton falls back to a
            // <button>) and keep navigating via router.push.
            href={external ? href : undefined}
            onClick={external ? undefined : () => router.push(href)}
          />
        </span>
      );
    }
    const { onClick } = props as ButtonAsButton;
    return (
      <span className={className}>
        <LiquidMetalButton label={label} onClick={onClick as (() => void) | undefined} />
      </span>
    );
  }

  if (props.href) {
    const { href, ...rest } = props as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const rest = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
