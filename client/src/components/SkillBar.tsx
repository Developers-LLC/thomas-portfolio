/**
 * CUPERTINO TERMINAL DESIGN
 * Animated skill progress bar with macOS-style design
 */
import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number;
  color?: string;
  delay?: number;
}

export function SkillBar({ name, level, color = "bg-primary", delay = 0 }: SkillBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground font-mono text-xs">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] as any }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
