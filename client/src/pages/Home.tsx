/**
 * CUPERTINO TERMINAL DESIGN — Home Page
 * macOS desktop simulation with floating windows, terminal hero, and skill infographics
 * Enhanced readability and visual polish
 */
import { Layout } from "@/components/Layout";
import { MacWindow } from "@/components/MacWindow";
import { TypingAnimation } from "@/components/TypingAnimation";
import { SkillBar } from "@/components/SkillBar";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  Zap,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";

const TECH_ABSTRACT = "https://private-us-east-1.manuscdn.com/sessionFile/eOMmS5YZBhucCxLU5YDBmm/sandbox/M0gZkv2DHvtSq8qnZypTkS-img-5_1772062104000_na1fn_dGVjaC1hYnN0cmFjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZU9NbVM1WVpCaHVjQ3hMVTVZREJtbS9zYW5kYm94L00wZ1prdjJESHZ0U3E4cW5aeXBUa1MtaW1nLTVfMTc3MjA2MjEwNDAwMF9uYTFmbl9kR1ZqYUMxaFluTjBjbUZqZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=F67cm5EGVp0t7XDqIcceJAGKCajfsl9p45A6PkgQEIB2E~FasMMRzAC0QwUa50v7eKc~idaISXTe6fBi0WAiEEAgJo5BxS~4cBP0jzhgEKEL-7w4SBeDHFaS1t72Bpg9vnX8ZXWcOXagKuGl2Cg82jukO9GzONuXYAhhZ6jyMg42GSfudQGOYviZ-mAQPO3PWUMjRfL2ym6VlGISz9IfgjmjDmJ0mM0rZBcDaVY3-ITkFnxpCTml1ttT~4mTnR1ZmuH2Woq423diV5YJ4-TEFY9FHcp0v5qRFnCvImbfwNgJgb7NurqZgs9zde8E4fSkYu6dsN3JXTixNtbC4MKFvw__";

const TWITTER_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/eOMmS5YZBhucCxLU5YDBmm/sandbox/M0gZkv2DHvtSq8qnZypTkS-img-3_1772062097000_na1fn_dHdpdHRlci1wcm9qZWN0.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZU9NbVM1WVpCaHVjQ3hMVTVZREJtbS9zYW5kYm94L00wZ1prdjJESHZ0U3E4cW5aeXBUa1MtaW1nLTNfMTc3MjA2MjA5NzAwMF9uYTFmbl9kSGRwZEhSbGNpMXdjbTlxWldOMC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=k7no6PdgmxGlF2Zcl1ol0RA2GBdLXAJ5oH6T8tDL48x6VVY7O5yVV9U8Jbdyt7j9cvO6zMf6Pg6bTKdwkCc7ACHnDK1QOlFv025q2afINGCvfXZ-mr~cPZHFLdkHtqnKJ1HIj5DW3ZUFR0RCyhUfAA-q0wff18tEJ3LT1Sy5xrWjBvhikXKv2tga3kDhNR4CfcC-bDVBmnna52VjZBYuvfvM50ckcd49M6ZVkhDceHMQsgcPuuDF8MWO3uTdJYMJKfz1rKAoZDXVXXM2WKUASB3-84UxvcXqlUdXMWFZe1DSoWfxNY0xFaFT5pKp~mY9XEwK71C8uDgcdYWLHHOW3Q__";

const SLACK_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/eOMmS5YZBhucCxLU5YDBmm/sandbox/M0gZkv2DHvtSq8qnZypTkS-img-4_1772062107000_na1fn_c2xhY2stcHJvamVjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZU9NbVM1WVpCaHVjQ3hMVTVZREJtbS9zYW5kYm94L00wZ1prdjJESHZ0U3E4cW5aeXBUa1MtaW1nLTRfMTc3MjA2MjEwNzAwMF9uYTFmbl9jMnhoWTJzdGNISnZhbVZqZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GcqkPiu8uraycktbFtfdEU5OfiR7~98vMG9nbG0CV2d6SMxYKg0XtdXhW7NqYq0KPSktA5t63bSuxB1sA6zr8cgz8wJhw9Z73VO7H1QdgfF71TdvflvsJr2fRzlhkspiSoKSUVfQS~YGjRWA-gGKucmz0X32dXUEtM5285SpR~ZrK2Oq2QI6o6CyaOHvD8iv9e-d12w9jeoUOO3II8U1m8okCMcGWlzGXa1~-ZWBwo0mvKw~NP30ujIm-VEvlv7pLlFZtCPm8j5nwe4aX9G0rjCPMRID3gekYdGL3ez3fMGqZR-hOr8ZUFyCV-B7rbma3pdri-O3DP7ZmxmJfGRBjA__";

const techStack = [
  { name: "React", icon: "⚛", color: "bg-blue-500/15 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/25 dark:border-blue-500/30" },
  { name: "Next.js", icon: "▲", color: "bg-foreground/8 dark:bg-foreground/10 text-foreground border-foreground/15 dark:border-foreground/20" },
  { name: "Node.js", icon: "⬡", color: "bg-green-500/15 dark:bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/25 dark:border-green-500/30" },
  { name: "TypeScript", icon: "TS", color: "bg-blue-600/15 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 border-blue-600/25 dark:border-blue-600/30" },
  { name: "Stripe", icon: "S", color: "bg-purple-500/15 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/25 dark:border-purple-500/30" },
  { name: "Supabase", icon: "⚡", color: "bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/25 dark:border-emerald-500/30" },
  { name: "Vercel", icon: "▲", color: "bg-foreground/8 dark:bg-foreground/10 text-foreground border-foreground/15 dark:border-foreground/20" },
  { name: "Shadcn/UI", icon: "◆", color: "bg-foreground/8 dark:bg-foreground/10 text-foreground border-foreground/15 dark:border-foreground/20" },
];

const skills = [
  { name: "React / Next.js", level: 95, color: "bg-blue-500" },
  { name: "Node.js / Express", level: 90, color: "bg-green-500" },
  { name: "TypeScript", level: 92, color: "bg-blue-400" },
  { name: "Supabase / PostgreSQL", level: 88, color: "bg-emerald-500" },
  { name: "Stripe Integration", level: 85, color: "bg-purple-500" },
  { name: "UI/UX Design", level: 87, color: "bg-pink-500" },
];

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Mastery",
    description: "End-to-end development from React frontends to Node.js backends with type-safe APIs.",
  },
  {
    icon: Globe,
    title: "Remote-First",
    description: "Experienced in async communication, distributed teams, and self-directed project delivery.",
  },
  {
    icon: Layers,
    title: "Production Scale",
    description: "Built and shipped real-time applications handling concurrent users and complex state.",
  },
  {
    icon: Zap,
    title: "Modern Stack",
    description: "Deep expertise in the latest tools: Next.js App Router, Supabase, Stripe, and Vercel.",
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as any } },
};

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <Layout>
      <div className="container max-w-6xl mx-auto space-y-20">
        {/* ===== HERO SECTION ===== */}
        <section className="min-h-[85vh] flex items-center pt-4">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center w-full">
            {/* Left: Terminal window */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as any }}
              >
                <MacWindow title="thomas@portfolio ~ zsh" variant="terminal" animate={false}>
                  <div className="space-y-3 text-sm leading-relaxed">
                    <p>
                      <span className="text-blue-400">thomas</span>
                      <span className="text-muted-foreground">@</span>
                      <span className="text-green-400">portfolio</span>
                      <span className="text-muted-foreground"> ~ % </span>
                      <span className="text-white font-medium">whoami</span>
                    </p>
                    <p className="text-emerald-400 text-base font-medium">Thomas Perdana — Full Stack Developer</p>
                    <p>
                      <span className="text-blue-400">thomas</span>
                      <span className="text-muted-foreground">@</span>
                      <span className="text-green-400">portfolio</span>
                      <span className="text-muted-foreground"> ~ % </span>
                      <span className="text-white font-medium">cat skills.txt</span>
                    </p>
                    <p className="text-amber-400">React, Next.js, Node.js, TypeScript, Supabase, Stripe, Vercel</p>
                    <p>
                      <span className="text-blue-400">thomas</span>
                      <span className="text-muted-foreground">@</span>
                      <span className="text-green-400">portfolio</span>
                      <span className="text-muted-foreground"> ~ % </span>
                      <span className="text-white font-medium">echo $STATUS</span>
                    </p>
                    <p className="text-emerald-400">
                      <TypingAnimation
                        texts={[
                          "Available for remote opportunities",
                          "Building production-grade web apps",
                          "Shipping full-stack solutions daily",
                          "Open to exciting new challenges",
                        ]}
                        speed={50}
                        pauseTime={2500}
                      />
                    </p>
                  </div>
                </MacWindow>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  size="lg"
                  onClick={() => navigate("/projects")}
                  className="glow-blue text-base px-6"
                >
                  View Projects <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/resume")}
                  className="bg-transparent text-base px-6 border-foreground/25 hover:bg-foreground/5"
                >
                  Download Resume
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex gap-4"
              >
                <a href="https://github.com/Developers-LLC" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl hover:bg-accent/50 transition-all text-muted-foreground hover:text-foreground hover:scale-110">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl hover:bg-accent/50 transition-all text-muted-foreground hover:text-foreground hover:scale-110">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:thomas@thomasperdana.com" className="p-2.5 rounded-xl hover:bg-accent/50 transition-all text-muted-foreground hover:text-foreground hover:scale-110">
                  <Mail className="w-5 h-5" />
                </a>
              </motion.div>
            </div>

            {/* Right: Tech abstract image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-[60px]" />
                <img
                  src={TECH_ABSTRACT}
                  alt="Full Stack Development Technologies"
                  className="relative rounded-3xl w-full max-w-md mx-auto drop-shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===== TECH STACK BADGES ===== */}
        <section>
          <MacWindow title="Tech Stack">
            <div className="flex flex-wrap gap-3 justify-center py-2">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Badge
                    variant="outline"
                    className={`px-4 py-2.5 text-sm font-medium border ${tech.color} transition-all hover:scale-105 cursor-default`}
                  >
                    <span className="mr-2 font-mono text-base">{tech.icon}</span>
                    {tech.name}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </MacWindow>
        </section>

        {/* ===== HIGHLIGHTS GRID ===== */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-10 text-center"
          >
            Why <span className="gradient-text">Hire Me</span>
          </motion.h2>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {highlights.map((item) => (
              <motion.div key={item.title} variants={fadeUp}>
                <MacWindow variant="compact">
                  <div className="flex gap-4 items-start">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1.5 text-base">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </MacWindow>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ===== SKILLS INFOGRAPHIC ===== */}
        <section>
          <MacWindow title="Skills — Proficiency">
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
              {skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={skill.color}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </MacWindow>
        </section>

        {/* ===== QUICK PROJECT PREVIEW ===== */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-10 text-center"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Twitter (X) Clone",
                desc: "Real-time micro-blogging platform with tweets, timeline, mentions, and hashtags.",
                url: "https://twitter.thomasperdana.com",
                github: "https://github.com/Developers-LLC/twitter-clone",
                tags: ["React", "Node.js", "Real-time", "Supabase"],
                img: TWITTER_IMG,
              },
              {
                title: "Slack Clone",
                desc: "Chat-based collaboration hub with channels, DMs, file sharing, and search.",
                url: "https://slack.thomasperdana.com",
                github: "https://github.com/Developers-LLC/slack-app",
                tags: ["React", "Next.js", "Real-time", "Stripe"],
                img: SLACK_IMG,
              },
            ].map((project) => (
              <MacWindow key={project.title} title={project.title}>
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden border border-border/30 group">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-48 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4 pt-1">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" /> Source Code
                    </a>
                  </div>
                </div>
              </MacWindow>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" onClick={() => navigate("/projects")} className="bg-transparent border-foreground/25 hover:bg-foreground/5">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>

        {/* ===== CONTACT CTA ===== */}
        <section className="pb-8">
          <MacWindow title="Contact">
            <div className="py-10 space-y-5 text-center">
              <h2 className="text-3xl font-bold">
                Let's Build Something <span className="gradient-text">Together</span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
                I'm actively looking for remote full-stack developer positions. If you're building
                something exciting with React, Next.js, or Node.js — I'd love to hear from you.
              </p>
              <div className="flex justify-center gap-4 pt-4">
                <Button size="lg" asChild className="glow-blue text-base px-6">
                  <a href="mailto:thomas@thomasperdana.com">
                    <Mail className="mr-2 w-4 h-4" /> Get in Touch
                  </a>
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/resume")} className="bg-transparent text-base px-6 border-foreground/25 hover:bg-foreground/5">
                  View Resume
                </Button>
              </div>
            </div>
          </MacWindow>
        </section>
      </div>
    </Layout>
  );
}
