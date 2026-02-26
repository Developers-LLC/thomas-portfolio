/**
 * CUPERTINO TERMINAL DESIGN
 * macOS-style window component with traffic light buttons and frosted glass
 * Terminal variant uses fully opaque dark background
 */
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type CSSProperties } from "react";

interface MacWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "terminal" | "compact";
  animate?: boolean;
}

export function MacWindow({ title, children, className, variant = "default", animate = true }: MacWindowProps) {
  const Wrapper = animate ? motion.div : "div";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, y: 30, scale: 0.95 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as any },
      }
    : {};

  const isTerminal = variant === "terminal";

  // Terminal uses fully opaque backgrounds, glass panels use the CSS class
  const wrapperStyle: CSSProperties | undefined = isTerminal
    ? {
        background: "#0a0a1c",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 2px 12px rgba(0,0,0,0.35)",
        backdropFilter: "none",
      }
    : undefined;

  const titleBarStyle: CSSProperties | undefined = isTerminal
    ? { background: "#080816" }
    : undefined;

  const contentStyle: CSSProperties | undefined = isTerminal
    ? { background: "#0a0a1c" }
    : undefined;

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "rounded-xl overflow-hidden",
        isTerminal ? "font-mono" : "glass-panel",
        className
      )}
      style={wrapperStyle}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-3 px-4 py-3 border-b border-foreground/10"
        style={titleBarStyle}
      >
        <div className="traffic-light">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        {title && (
          <span className={cn(
            "text-xs font-medium tracking-wide flex-1 text-center -ml-[54px]",
            isTerminal ? "text-gray-500" : "text-muted-foreground"
          )}>
            {title}
          </span>
        )}
      </div>
      {/* Content */}
      <div
        className={cn(
          variant === "compact" ? "p-4" : "p-6",
        )}
        style={contentStyle}
      >
        {children}
      </div>
    </Wrapper>
  );
}
