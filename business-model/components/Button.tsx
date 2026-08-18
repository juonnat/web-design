import Link from "next/link";
import { type ComponentPropsWithoutRef } from "react";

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

// The one filled surface per screen lives here (variant="filled"). Reach
// for "outline" or "bare" everywhere else — see /CLAUDE.md non-negotiable
// #7. Never give this component an ember-accent treatment (#4): the accent
// is editorial credit only, it doesn't touch buttons.
const base =
  "voice-label inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3.5 text-label transition-[color,background-color,border-color,transform] duration-300 ease-[var(--ease-mass)] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  filled: "rounded-[var(--radius-pill)] bg-cream text-shadow hover:bg-cream/85",
  outline: "rounded-[var(--radius-outline)] border border-border text-cream hover:border-cream",
  bare: "text-cream/80 hover:text-cream",
};

export default function Button({ variant = "outline", className = "", children, ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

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
