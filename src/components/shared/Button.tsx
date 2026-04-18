import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-mint-dim to-mint text-ink-950 font-medium shadow-glow hover:opacity-95 active:scale-[0.98]",
  secondary:
    "bg-white/5 text-mist border border-white/10 hover:bg-white/10 hover:border-white/15",
  ghost: "text-zinc-400 hover:text-mist hover:bg-white/5",
};

type Common = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

export type ButtonProps = Common &
  (
    | ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">)
    | ({ href?: undefined } & ComponentProps<"button">)
  );

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = props.className;
  const children = props.children;
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm transition-all duration-200 disabled:pointer-events-none disabled:opacity-40",
    variants[variant],
    className,
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, variant: _v, className: _c, children: _ch, ...linkRest } =
      props;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    className: _c,
    children: _ch,
    href: _h,
    ...btnRest
  } = props as Common & ComponentProps<"button"> & { href?: undefined };

  return (
    <button className={classes} {...btnRest}>
      {children}
    </button>
  );
}
