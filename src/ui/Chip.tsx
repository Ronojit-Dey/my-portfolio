import { ReactNode } from "react";

type Tone = "primary" | "secondary" | "tertiary" | "neutral" | "outline";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary-container text-white border-4 border-black",
  secondary: "bg-secondary-fixed text-black border-4 border-black",
  tertiary: "bg-tertiary-fixed text-black border-4 border-black",
  neutral: "bg-surface-container-highest text-black border-4 border-black",
  outline: "border-2 border-black text-black bg-transparent",
};

interface ChipProps {
  children: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
  className?: string;
}

/** Small JetBrains Mono rectangular tag — used for tech stack pills and skill tags. */
export default function Chip({ children, tone = "neutral", icon, className = "" }: ChipProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 px-3 py-1 font-mono text-label-mono uppercase",
        toneClasses[tone],
        className,
      ].join(" ")}
    >
      {icon}
      {children}
    </span>
  );
}
