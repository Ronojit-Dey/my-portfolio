import { ButtonHTMLAttributes, AnchorHTMLAttributes, ElementType, ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary" | "white" | "black";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary-container text-white",
  secondary: "bg-secondary text-white",
  tertiary: "bg-tertiary-fixed text-black",
  white: "bg-white text-black",
  black: "bg-black text-white",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2",
  lg: "px-8 py-4",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Kinetic Logic core interactive primitive.
 * Every "block" on the page — buttons, chips, framed boxes — shares the
 * same 4px black border + hard-offset shadow language. Centralizing the
 * shadow/press mechanics here means updating the brand's tactile feel is a
 * one-file change instead of a find-and-replace across every component.
 */
export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  children,
  className = "",
  as,
  ...props
}: BaseProps &
  (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>) & {
    as?: ElementType;
  }) {
  const Component = as || "button";

  return (
    <Component
      className={[
        "border-4 border-black font-display font-bold uppercase",
        "shadow-neo-sm transition-transform duration-100",
        "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo",
        "active:translate-x-1 active:translate-y-1 active:shadow-neo-none",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </Component>
  );
}
