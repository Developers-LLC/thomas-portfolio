/**
 * CUPERTINO TERMINAL DESIGN
 * macOS-style top menu bar with Apple logo home button
 * Explicit light/dark mode colors for full visibility
 */
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { Wifi, Volume2, Monitor } from "lucide-react";
import { useState, useEffect } from "react";

export function MenuBar() {
  const [, navigate] = useLocation();
  const { theme } = useTheme();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const isDark = theme === "dark";
  const textColor = isDark ? "#e5e5ea" : "#1d1d1f";
  const mutedColor = isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)";
  const iconColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.55)";

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as any }}
      className="fixed top-0 left-0 right-0 z-50 h-9 flex items-center justify-between px-5 text-xs font-medium"
      style={{
        background: isDark
          ? "rgba(15, 15, 25, 0.85)"
          : "rgba(238, 238, 244, 0.88)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        borderBottom: isDark
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(0,0,0,0.12)",
      }}
    >
      {/* Left: Apple logo / Home */}
      <div className="flex items-center gap-5">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1 hover:opacity-70 transition-opacity"
          aria-label="Home"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={textColor} className="opacity-90">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
        </button>
        <span className="font-semibold tracking-tight" style={{ color: textColor }}>
          Thomas Perdana
        </span>
        <span style={{ color: mutedColor }}>Portfolio</span>
      </div>

      {/* Right: System tray */}
      <div className="flex items-center gap-3">
        <Volume2 className="w-3.5 h-3.5" style={{ color: iconColor }} />
        <Wifi className="w-3.5 h-3.5" style={{ color: iconColor }} />
        <Monitor className="w-3.5 h-3.5" style={{ color: iconColor }} />
        <span className="ml-1 tabular-nums" style={{ color: textColor }}>{time}</span>
      </div>
    </motion.header>
  );
}
