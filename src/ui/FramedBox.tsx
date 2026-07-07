import { ElementType, HTMLAttributes, ReactNode } from "react";

type Shadow = "neo" | "neo-sm" | "neo-lg" | "none";

interface FramedBoxProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  shadow?: Shadow;
  bg?: string;
  className?: string;
  as?: ElementType;
}

const shadowClasses: Record<Shadow, string> = {
  neo: "shadow-neo",
  "neo-sm": "shadow-neo-sm",
  "neo-lg": "shadow-neo-lg",
  none: "",
};

/**
 * "Framed Box" per DESIGN.md — containers within containers, each carrying
 * its own 4px black border. This is the structural atom behind every card,
 * chip container, and accordion panel on the page.
 */
export default function FramedBox({
  children,
  shadow = "neo",
  bg = "bg-white",
  className = "",
  as,
  ...props
}: FramedBoxProps) {
  const Component = as || "div";
  return (
    <Component
      className={["border-4 border-black", bg, shadowClasses[shadow], className].join(" ")}
      {...props}
    >
      {children}
    </Component>
  );
}
