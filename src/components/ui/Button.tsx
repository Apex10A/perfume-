import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-wide " +
  "transition-[background-color,color,border-color,transform] duration-300 ease-out-soft active:scale-[0.97]";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-bright",
  ghost: "border border-cream/25 text-cream hover:border-gold hover:text-gold-bright",
};

export const buttonClass = (variant: Variant = "gold", extra?: string) =>
  [base, variants[variant], extra].filter(Boolean).join(" ");

type Common = { variant?: Variant; children: ReactNode; className?: string };

export function ButtonLink({
  variant,
  className,
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass(variant, className)} {...rest}>
      {children}
    </a>
  );
}

export function Button({
  variant,
  className,
  children,
  type = "button",
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...rest}>
      {children}
    </button>
  );
}
