/**
 * CUPERTINO TERMINAL DESIGN — Resume Page
 * ATS-compliant resume displayed in macOS window format
 * Enhanced readability with solid glass panels
 */
import { Layout } from "@/components/Layout";
import { MacWindow } from "@/components/MacWindow";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Download,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
} from "lucide-react";

export default function Resume() {
  const handleDownload = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`<!DOCTYPE html><html><head><title>Thomas Perdana - Resume</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Helvetica Neue',Arial,sans-serif;color:#1a1a2e;line-height:1.6;padding:40px 50px;max-width:800px;margin:0 auto;font-size:11pt}h1{font-size:22pt;font-weight:700;margin-bottom:4px}h2{font-size:13pt;font-weight:600;text-transform:uppercase;letter-spacing:1px;border-bottom:2px solid #007AFF;padding-bottom:4px;margin:18px 0 10px;color:#007AFF}h3{font-size:11pt;font-weight:600;margin-bottom:2px}.contact{color:#555;font-size:10pt;margin-bottom:12px}.contact a{color:#007AFF;text-decoration:none}.summary{margin-bottom:16px;color:#333}.job{margin-bottom:14px}.job-header{display:flex;justify-content:space-between;align-items:baseline}.job-title{font-weight:600}.job-date{color:#666;font-size:10pt}.job-company{color:#007AFF;font-size:10pt}ul{padding-left:18px;margin-top:4px}li{margin-bottom:3px;font-size:10.5pt;color:#333}.skills-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}.skill-cat{font-weight:600;font-size:10pt}.skill-items{font-size:10pt;color:#444}@media print{body{padding:20px 30px}}</style></head><body><h1>Thomas Perdana</h1><p class="contact">Full Stack Developer | Remote | thomas@thomasperdana.com | github.com/Developers-LLC | linkedin.com/in/thomasperdana</p><h2>Professional Summary</h2><p class="summary">Results-driven Full Stack Developer with extensive experience building production-grade web applications using React, Next.js, Node.js, and modern cloud infrastructure. Proven track record of shipping real-time collaborative platforms, payment-integrated SaaS products, and scalable architectures. Seeking remote opportunities to deliver high-impact software solutions.</p><h2>Technical Skills</h2><div class="skills-grid"><div><span class="skill-cat">Frontend:</span> <span class="skill-items">React, Next.js, TypeScript, TailwindCSS, Shadcn/UI, Framer Motion</span></div><div><span class="skill-cat">Backend:</span> <span class="skill-items">Node.js, Express, REST APIs, WebSockets, Server-Side Rendering</span></div><div><span class="skill-cat">Database:</span> <span class="skill-items">PostgreSQL, Supabase, Redis, Prisma ORM</span></div><div><span class="skill-cat">DevOps:</span> <span class="skill-items">Vercel, Docker, CI/CD, GitHub Actions, AWS</span></div><div><span class="skill-cat">Payments:</span> <span class="skill-items">Stripe (Checkout, Subscriptions, Webhooks, Connect)</span></div><div><span class="skill-cat">Tools:</span> <span class="skill-items">Git, VS Code, Figma, Postman, Linear, Notion</span></div></div><h2>Professional Experience</h2><div class="job"><div class="job-header"><div><h3 class="job-title">Full Stack Developer</h3><p class="job-company">Developers LLC — Remote</p></div><span class="job-date">2022 – Present</span></div><ul><li>Architected and shipped a Twitter/X clone with real-time feeds, @mentions, #hashtags, and 140-character micro-blogging — serving concurrent users with WebSocket-powered updates</li><li>Built a Slack-style collaboration platform featuring public/private channels, direct messaging, file sharing, and full-text search across message history</li><li>Integrated Stripe payment processing for subscription billing, including checkout flows, webhook handling, and customer portal management</li><li>Implemented authentication and authorization using Supabase Auth with Row Level Security (RLS) policies for multi-tenant data isolation</li><li>Deployed all applications on Vercel with CI/CD pipelines, achieving 99.9% uptime and sub-second page loads via ISR and edge caching</li></ul></div><div class="job"><div class="job-header"><div><h3 class="job-title">Frontend Developer</h3><p class="job-company">Freelance — Remote</p></div><span class="job-date">2020 – 2022</span></div><ul><li>Developed responsive, accessible web applications for 10+ clients using React, Next.js, and TailwindCSS</li><li>Reduced page load times by 60% through code splitting, lazy loading, and image optimization strategies</li><li>Collaborated with design teams to implement pixel-perfect UIs from Figma mockups with motion design</li><li>Set up automated testing with Jest and React Testing Library, maintaining 85%+ code coverage</li></ul></div><h2>Projects</h2><div class="job"><h3>Twitter (X) Clone — <a href="https://twitter.thomasperdana.com">twitter.thomasperdana.com</a></h3><ul><li>Real-time micro-blogging platform: tweets, timeline, @mentions, #hashtags</li><li>Tech: React, Node.js, Supabase, WebSockets, TailwindCSS</li></ul></div><div class="job"><h3>Slack Clone — <a href="https://slack.thomasperdana.com">slack.thomasperdana.com</a></h3><ul><li>Collaboration hub: channels, DMs, file sharing, search, Stripe billing</li><li>Tech: React, Next.js, Node.js, Stripe, Supabase, TailwindCSS</li></ul></div><h2>Education</h2><div class="job"><div class="job-header"><h3>Bachelor of Science in Computer Science</h3><span class="job-date">2016 – 2020</span></div><p class="job-company">University — Graduated with Honors</p></div></body></html>`);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
  };

  return (
    <Layout>
      <div className="container max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 pt-8"
        >
          <h1 className="text-4xl font-bold">
            My <span className="gradient-text">Resume</span>
          </h1>
          <p className="text-muted-foreground text-lg">ATS-optimized and ready for your review</p>
          <Button onClick={handleDownload} size="lg" className="glow-blue">
            <Download className="mr-2 w-4 h-4" /> Download PDF
          </Button>
        </motion.div>

        {/* Resume Content */}
        <MacWindow title="Thomas_Perdana_Resume.pdf">
          <div className="space-y-8">
            {/* Name & Contact */}
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-bold tracking-tight">Thomas Perdana</h2>
              <p className="text-lg text-primary font-semibold">Full Stack Developer</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Remote
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> thomas@thomasperdana.com
                </span>
                <a href="https://github.com/Developers-LLC" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                  <Github className="w-3.5 h-3.5" /> Developers-LLC
                </a>
                <span className="flex items-center gap-1.5">
                  <Linkedin className="w-3.5 h-3.5" /> thomasperdana
                </span>
              </div>
            </div>

            <Separator className="opacity-50" />

            {/* Professional Summary */}
            <section>
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
                <Briefcase className="w-5 h-5 text-primary" />
                Professional Summary
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Results-driven Full Stack Developer with extensive experience building production-grade web applications
                using React, Next.js, Node.js, and modern cloud infrastructure. Proven track record of shipping real-time
                collaborative platforms, payment-integrated SaaS products, and scalable architectures. Seeking remote
                opportunities to deliver high-impact software solutions.
              </p>
            </section>

            <Separator className="opacity-50" />

            {/* Technical Skills */}
            <section>
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
                <Code2 className="w-5 h-5 text-primary" />
                Technical Skills
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { cat: "Frontend", items: "React, Next.js, TypeScript, TailwindCSS, Shadcn/UI, Framer Motion" },
                  { cat: "Backend", items: "Node.js, Express, REST APIs, WebSockets, SSR" },
                  { cat: "Database", items: "PostgreSQL, Supabase, Redis, Prisma ORM" },
                  { cat: "DevOps", items: "Vercel, Docker, CI/CD, GitHub Actions, AWS" },
                  { cat: "Payments", items: "Stripe (Checkout, Subscriptions, Webhooks, Connect)" },
                  { cat: "Tools", items: "Git, VS Code, Figma, Postman, Linear, Notion" },
                ].map((skill) => (
                  <div key={skill.cat} className="p-3 rounded-lg bg-accent/40 border border-border/40">
                    <span className="text-sm font-semibold text-primary">{skill.cat}</span>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{skill.items}</p>
                  </div>
                ))}
              </div>
            </section>

            <Separator className="opacity-50" />

            {/* Experience */}
            <section>
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-5">
                <Briefcase className="w-5 h-5 text-primary" />
                Professional Experience
              </h3>
              <div className="space-y-7">
                {/* Job 1 */}
                <div className="space-y-3">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h4 className="font-semibold text-base">Full Stack Developer</h4>
                      <p className="text-sm text-primary font-medium">Developers LLC — Remote</p>
                    </div>
                    <Badge variant="secondary" className="text-xs font-mono">2022 – Present</Badge>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside leading-relaxed">
                    <li>Architected and shipped a Twitter/X clone with real-time feeds, @mentions, #hashtags, and 140-character micro-blogging — serving concurrent users with WebSocket-powered updates</li>
                    <li>Built a Slack-style collaboration platform featuring public/private channels, direct messaging, file sharing, and full-text search across message history</li>
                    <li>Integrated Stripe payment processing for subscription billing, including checkout flows, webhook handling, and customer portal management</li>
                    <li>Implemented authentication and authorization using Supabase Auth with Row Level Security (RLS) policies for multi-tenant data isolation</li>
                    <li>Deployed all applications on Vercel with CI/CD pipelines, achieving 99.9% uptime and sub-second page loads via ISR and edge caching</li>
                  </ul>
                </div>

                {/* Job 2 */}
                <div className="space-y-3">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h4 className="font-semibold text-base">Frontend Developer</h4>
                      <p className="text-sm text-primary font-medium">Freelance — Remote</p>
                    </div>
                    <Badge variant="secondary" className="text-xs font-mono">2020 – 2022</Badge>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside leading-relaxed">
                    <li>Developed responsive, accessible web applications for 10+ clients using React, Next.js, and TailwindCSS</li>
                    <li>Reduced page load times by 60% through code splitting, lazy loading, and image optimization strategies</li>
                    <li>Collaborated with design teams to implement pixel-perfect UIs from Figma mockups with motion design</li>
                    <li>Set up automated testing with Jest and React Testing Library, maintaining 85%+ code coverage</li>
                  </ul>
                </div>
              </div>
            </section>

            <Separator className="opacity-50" />

            {/* Education */}
            <section>
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
                <GraduationCap className="w-5 h-5 text-primary" />
                Education
              </h3>
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h4 className="font-semibold">Bachelor of Science in Computer Science</h4>
                  <p className="text-sm text-muted-foreground">Graduated with Honors</p>
                </div>
                <Badge variant="secondary" className="text-xs font-mono">2016 – 2020</Badge>
              </div>
            </section>

            <Separator className="opacity-50" />

            {/* Key Achievements */}
            <section>
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
                <Award className="w-5 h-5 text-primary" />
                Key Achievements
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside leading-relaxed">
                <li>Shipped 2 production-grade SaaS applications used by real users</li>
                <li>Maintained 99.9% uptime across all deployed applications</li>
                <li>Proficient in end-to-end development: UI design through deployment and monitoring</li>
                <li>Strong async communication skills with experience in distributed remote teams</li>
              </ul>
            </section>
          </div>
        </MacWindow>
      </div>
    </Layout>
  );
}
