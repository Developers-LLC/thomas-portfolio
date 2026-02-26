/**
 * CUPERTINO TERMINAL DESIGN — Projects Page
 * Detailed project showcases in macOS windows
 * Enhanced readability and visual polish
 */
import { Layout } from "@/components/Layout";
import { MacWindow } from "@/components/MacWindow";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ExternalLink,
  Github,
  Users,
  Target,
  Layers,
  MessageSquare,
  Hash,
  AtSign,
  Search,
  FileText,
  BarChart3,
} from "lucide-react";

const TWITTER_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/eOMmS5YZBhucCxLU5YDBmm/sandbox/M0gZkv2DHvtSq8qnZypTkS-img-3_1772062097000_na1fn_dHdpdHRlci1wcm9qZWN0.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZU9NbVM1WVpCaHVjQ3hMVTVZREJtbS9zYW5kYm94L00wZ1prdjJESHZ0U3E4cW5aeXBUa1MtaW1nLTNfMTc3MjA2MjA5NzAwMF9uYTFmbl9kSGRwZEhSbGNpMXdjbTlxWldOMC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=k7no6PdgmxGlF2Zcl1ol0RA2GBdLXAJ5oH6T8tDL48x6VVY7O5yVV9U8Jbdyt7j9cvO6zMf6Pg6bTKdwkCc7ACHnDK1QOlFv025q2afINGCvfXZ-mr~cPZHFLdkHtqnKJ1HIj5DW3ZUFR0RCyhUfAA-q0wff18tEJ3LT1Sy5xrWjBvhikXKv2tga3kDhNR4CfcC-bDVBmnna52VjZBYuvfvM50ckcd49M6ZVkhDceHMQsgcPuuDF8MWO3uTdJYMJKfz1rKAoZDXVXXM2WKUASB3-84UxvcXqlUdXMWFZe1DSoWfxNY0xFaFT5pKp~mY9XEwK71C8uDgcdYWLHHOW3Q__";

const SLACK_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/eOMmS5YZBhucCxLU5YDBmm/sandbox/M0gZkv2DHvtSq8qnZypTkS-img-4_1772062107000_na1fn_c2xhY2stcHJvamVjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZU9NbVM1WVpCaHVjQ3hMVTVZREJtbS9zYW5kYm94L00wZ1prdjJESHZ0U3E4cW5aeXBUa1MtaW1nLTRfMTc3MjA2MjEwNzAwMF9uYTFmbl9jMnhoWTJzdGNISnZhbVZqZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GcqkPiu8uraycktbFtfdEU5OfiR7~98vMG9nbG0CV2d6SMxYKg0XtdXhW7NqYq0KPSktA5t63bSuxB1sA6zr8cgz8wJhw9Z73VO7H1QdgfF71TdvflvsJr2fRzlhkspiSoKSUVfQS~YGjRWA-gGKucmz0X32dXUEtM5285SpR~ZrK2Oq2QI6o6CyaOHvD8iv9e-d12w9jeoUOO3II8U1m8okCMcGWlzGXa1~-ZWBwo0mvKw~NP30ujIm-VEvlv7pLlFZtCPm8j5nwe4aX9G0rjCPMRID3gekYdGL3ez3fMGqZR-hOr8ZUFyCV-B7rbma3pdri-O3DP7ZmxmJfGRBjA__";

const projects = [
  {
    id: "twitter",
    title: "Twitter (X) Clone",
    subtitle: "Real-time Micro-Blogging Platform",
    img: TWITTER_IMG,
    problem: "Traditional blogging is too long-form and high-effort; SMS is limited to 1-to-1 communication; Breaking news is filtered through slow media gatekeepers.",
    solution: 'A "micro-blogging" platform that broadcasts SMS-length updates (140 characters) to a public feed of followers in real-time.',
    audience: "Journalists, public figures, and mobile-first users.",
    features: [
      { icon: MessageSquare, text: 'The "Tweet" — text input max 140 chars' },
      { icon: BarChart3, text: "The Timeline — reverse chronological feed" },
      { icon: AtSign, text: "@Mentions for user tagging" },
      { icon: Hash, text: "#Hashtags for categorization" },
    ],
    metric: "Daily Active Users (DAU)",
    techStack: ["React", "Node.js", "Supabase", "Real-time WebSockets", "TailwindCSS"],
    liveUrl: "https://twitter.thomasperdana.com",
    githubUrl: "https://github.com/Developers-LLC/twitter-clone",
  },
  {
    id: "slack",
    title: "Slack Clone",
    subtitle: "Chat-Based Collaboration Hub",
    img: SLACK_IMG,
    problem: "Internal office email is slow, formal, silos information, and lacks the immediacy required for modern agile teams.",
    solution: 'A chat-based collaboration hub that organizes conversations into "Channels" rather than threads, integrating with third-party tools.',
    audience: "Tech startups, agile development teams, enterprise businesses.",
    features: [
      { icon: Layers, text: "Channels — Public & Private" },
      { icon: MessageSquare, text: "Direct Messaging (1:1)" },
      { icon: FileText, text: "File sharing & attachments" },
      { icon: Search, text: "Search history across all channels" },
    ],
    metric: "Messages sent per active user per day",
    techStack: ["React", "Next.js", "Node.js", "Stripe", "Supabase", "TailwindCSS"],
    liveUrl: "https://slack.thomasperdana.com",
    githubUrl: "https://github.com/Developers-LLC/slack-app",
  },
];

export default function Projects() {
  return (
    <Layout>
      <div className="container max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 pt-8"
        >
          <h1 className="text-4xl font-bold">
            Project <span className="gradient-text">Showcase</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
            Production-grade web applications built with modern full-stack technologies.
            Each project demonstrates end-to-end development from concept to deployment.
          </p>
        </motion.div>

        {/* Projects */}
        {projects.map((project) => (
          <MacWindow key={project.id} title={`${project.title} — PRD`}>
            <div className="space-y-6">
              {/* Screenshot */}
              <div className="rounded-lg overflow-hidden border border-border/30 group">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-64 md:h-80 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <div>
                <h2 className="text-2xl font-bold">{project.title}</h2>
                <p className="text-muted-foreground text-base">{project.subtitle}</p>
              </div>

              <Separator className="opacity-50" />

              {/* PRD Sections */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Problem */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-destructive">
                    <Target className="w-4 h-4" />
                    Problem
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
                </div>

                {/* Solution */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Layers className="w-4 h-4" />
                    Solution
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <Separator className="opacity-50" />

              {/* Target Audience */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Users className="w-4 h-4 text-blue-400" />
                  Target Audience
                </div>
                <p className="text-sm text-muted-foreground">{project.audience}</p>
              </div>

              {/* Core Features */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Core Features</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <div
                      key={feature.text}
                      className="flex items-center gap-3 p-3 rounded-lg bg-accent/40 border border-border/40"
                    >
                      <feature.icon className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-sm">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* North Star Metric */}
              <div className="p-4 rounded-lg bg-primary/8 border border-primary/15">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-1">
                  <BarChart3 className="w-4 h-4" />
                  North Star Metric
                </div>
                <p className="text-sm text-muted-foreground">{project.metric}</p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-2">
                <Button asChild size="sm" className="glow-blue">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 w-4 h-4" /> Live Demo
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="bg-transparent border-foreground/25 hover:bg-foreground/5">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 w-4 h-4" /> Source Code
                  </a>
                </Button>
              </div>
            </div>
          </MacWindow>
        ))}
      </div>
    </Layout>
  );
}
