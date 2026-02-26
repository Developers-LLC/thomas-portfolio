/**
 * CUPERTINO TERMINAL DESIGN
 * macOS-style dock navigation with magnification hover effect
 * Explicit light/dark mode colors for full visibility
 */
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Home, FileText, FolderOpen, Mail, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useState } from "react";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: FolderOpen, label: "Projects", path: "/projects" },
  { icon: FileText, label: "Resume", path: "/resume" },
  { icon: Mail, label: "Cover Letter", path: "/cover-letter" },
];

export function Dock() {
  const [location, navigate] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const isDark = theme === "dark";

  const getScale = (index: number) => {
    if (hoveredIndex === null) return 1;
    const distance = Math.abs(index - hoveredIndex);
    if (distance === 0) return 1.4;
    if (distance === 1) return 1.18;
    if (distance === 2) return 1.05;
    return 1;
  };

  const getTranslateY = (index: number) => {
    if (hoveredIndex === null) return 0;
    const distance = Math.abs(index - hoveredIndex);
    if (distance === 0) return -8;
    if (distance === 1) return -4;
    return 0;
  };

  const allItems = [
    ...navItems,
    { icon: isDark ? Sun : Moon, label: isDark ? "Light Mode" : "Dark Mode", path: "theme" },
  ];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] as any }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
    >
      <div
        className="rounded-2xl px-4 py-2.5 flex items-end gap-1.5"
        style={{
          background: isDark
            ? "rgba(18, 18, 35, 0.85)"
            : "rgba(240, 240, 248, 0.9)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.1)"
            : "1px solid rgba(0,0,0,0.12)",
          backdropFilter: "blur(28px) saturate(200%)",
          WebkitBackdropFilter: "blur(28px) saturate(200%)",
          boxShadow: isDark
            ? "0 4px 30px rgba(0,0,0,0.3)"
            : "0 4px 30px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        {allItems.map((item, index) => {
          const isActive = item.path !== "theme" && location === item.path;
          const scale = getScale(index);
          const translateY = getTranslateY(index);
          const Icon = item.icon;

          return (
            <Tooltip key={item.label}>
              <TooltipTrigger asChild>
                <motion.button
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => {
                    if (item.path === "theme") {
                      toggleTheme?.();
                    } else {
                      navigate(item.path);
                    }
                  }}
                  animate={{ scale, y: translateY }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className={cn(
                    "relative flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-200"
                  )}
                  style={{
                    color: isActive
                      ? (isDark ? "#818cf8" : "#4338ca")
                      : (isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.45)"),
                    background: isActive
                      ? (isDark ? "rgba(129,140,248,0.15)" : "rgba(67,56,202,0.1)")
                      : "transparent",
                  }}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                  {isActive && (
                    <motion.div
                      layoutId="dock-indicator"
                      className="absolute -bottom-1.5 w-1 h-1 rounded-full"
                      style={{ background: isDark ? "#818cf8" : "#4338ca" }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.button>
              </TooltipTrigger>
              <TooltipContent side="top" className="text-xs font-medium">
                {item.label}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </motion.div>
  );
}
