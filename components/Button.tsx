import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "link" | "linkLight";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink hover:bg-accent-600 active:bg-accent-600 hover:scale-[1.03] active:scale-[0.98]",
  secondary:
    "bg-transparent text-text-primary border border-border-strong hover:border-accent hover:text-accent hover:scale-[1.03] active:scale-[0.98]",
  whatsapp: "bg-[#25D366] text-white hover:brightness-95",
  link: "",
  linkLight: "",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  if (variant === "link" || variant === "linkLight") {
    const classes = `group inline-flex items-center gap-2 font-body text-sm font-semibold text-text-primary ${className}`;
    const content = (
      <>
        <span className="border-b border-text-primary/40 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
          {children}
        </span>
        <ArrowRight
          size={16}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
          aria-hidden="true"
        />
      </>
    );
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  const classes = `inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3.5 font-body text-sm font-semibold tracking-wide transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
