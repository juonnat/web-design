import Link from "next/link";
import { type ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "outline" | "ghost";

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

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 min-h-11 text-[15px] font-semibold tracking-tight transition-all duration-300 ease-[var(--ease-mass)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_0_0_0_rgba(124,108,255,0)] hover:bg-accent-strong hover:shadow-[0_0_28px_4px_rgba(124,108,255,0.45)] active:scale-[0.98]",
  outline:
    "border border-border-strong text-ink hover:border-accent hover:text-accent hover:bg-accent-soft active:scale-[0.98]",
  ghost: "text-ink-muted hover:text-ink",
};

export default function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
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
