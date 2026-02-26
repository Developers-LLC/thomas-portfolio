/**
 * CUPERTINO TERMINAL DESIGN — Cover Letter Page
 * ATS-compliant cover letter in macOS window format
 * Enhanced readability with solid glass panels
 */
import { Layout } from "@/components/Layout";
import { MacWindow } from "@/components/MacWindow";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Download, Mail, Calendar } from "lucide-react";

export default function CoverLetter() {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleDownload = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`<!DOCTYPE html><html><head><title>Thomas Perdana - Cover Letter</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Helvetica Neue',Arial,sans-serif;color:#1a1a2e;line-height:1.8;padding:50px 60px;max-width:800px;margin:0 auto;font-size:11pt}h1{font-size:22pt;font-weight:700;margin-bottom:4px}.contact{color:#555;font-size:10pt;margin-bottom:24px}.contact a{color:#007AFF;text-decoration:none}.date{color:#666;margin-bottom:20px;font-size:10pt}.greeting{font-weight:600;margin-bottom:12px}p{margin-bottom:14px;text-align:justify}.closing{margin-top:24px}.signature{margin-top:8px;font-weight:600}@media print{body{padding:30px 40px}}</style></head><body><h1>Thomas Perdana</h1><p class="contact">Full Stack Developer | Remote | thomas@thomasperdana.com | github.com/Developers-LLC</p><p class="date">${today}</p><p class="greeting">Dear Hiring Manager,</p><p>I am writing to express my strong interest in the Full Stack Developer position at your company. With extensive experience building production-grade web applications using React, Next.js, Node.js, and modern cloud infrastructure, I am confident in my ability to contribute meaningfully to your engineering team from day one.</p><p>In my current role at Developers LLC, I have architected and shipped two complex, real-time web applications that demonstrate the full breadth of my technical capabilities. My Twitter/X clone features real-time feeds powered by WebSockets, @mentions, #hashtags, and a reverse-chronological timeline — all built with React and Supabase. My Slack clone implements public and private channels, direct messaging, file sharing, full-text search, and Stripe-integrated subscription billing. Both applications are deployed on Vercel with CI/CD pipelines and maintain 99.9% uptime.</p><p>What sets me apart is my end-to-end ownership mentality. I don't just write code — I design user experiences with Figma, architect databases with Supabase and PostgreSQL, implement secure authentication with Row Level Security, integrate payment systems with Stripe, and deploy with automated CI/CD on Vercel. This full-stack fluency allows me to move fast, ship independently, and communicate effectively across product, design, and engineering teams.</p><p>I am particularly drawn to remote-first companies that value async communication, autonomy, and shipping velocity. Having worked remotely throughout my career, I have developed strong self-direction, clear written communication, and the discipline to deliver consistently without oversight. I thrive in environments where engineers are trusted to own their work end-to-end.</p><p>My technical stack — React, Next.js, Node.js, TypeScript, Supabase, Stripe, and Vercel — aligns closely with the modern tools that high-performing engineering teams rely on. I am eager to bring this expertise to your team and contribute to building products that users love.</p><p>I would welcome the opportunity to discuss how my experience and skills can benefit your organization. Thank you for considering my application. I look forward to hearing from you.</p><div class="closing"><p>Sincerely,</p><p class="signature">Thomas Perdana</p><p class="contact">thomas@thomasperdana.com</p></div></body></html>`);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
  };

  return (
    <Layout>
      <div className="container max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 pt-8"
        >
          <h1 className="text-4xl font-bold">
            Cover <span className="gradient-text">Letter</span>
          </h1>
          <p className="text-muted-foreground text-lg">Tailored for remote full-stack developer positions</p>
          <Button onClick={handleDownload} size="lg" className="glow-blue">
            <Download className="mr-2 w-4 h-4" /> Download PDF
          </Button>
        </motion.div>

        {/* Cover Letter Content */}
        <MacWindow title="Thomas_Perdana_Cover_Letter.pdf">
          <div className="space-y-6 max-w-none">
            {/* Header */}
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight">Thomas Perdana</h2>
              <p className="text-primary font-semibold">Full Stack Developer</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> thomas@thomasperdana.com
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {today}
                </span>
              </div>
            </div>

            <Separator className="opacity-50" />

            {/* Letter Body */}
            <div className="space-y-5 text-sm leading-[1.8] text-foreground/90">
              <p className="font-semibold text-base">Dear Hiring Manager,</p>

              <p>
                I am writing to express my strong interest in the Full Stack Developer position at your company.
                With extensive experience building production-grade web applications using React, Next.js, Node.js,
                and modern cloud infrastructure, I am confident in my ability to contribute meaningfully to your
                engineering team from day one.
              </p>

              <p>
                In my current role at Developers LLC, I have architected and shipped two complex, real-time web
                applications that demonstrate the full breadth of my technical capabilities. My{" "}
                <a href="https://twitter.thomasperdana.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                  Twitter/X clone
                </a>{" "}
                features real-time feeds powered by WebSockets, @mentions, #hashtags, and a reverse-chronological
                timeline — all built with React and Supabase. My{" "}
                <a href="https://slack.thomasperdana.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                  Slack clone
                </a>{" "}
                implements public and private channels, direct messaging, file sharing, full-text search, and
                Stripe-integrated subscription billing. Both applications are deployed on Vercel with CI/CD
                pipelines and maintain 99.9% uptime.
              </p>

              <p>
                What sets me apart is my <strong>end-to-end ownership mentality</strong>. I don't just write code — I design
                user experiences with Figma, architect databases with Supabase and PostgreSQL, implement secure
                authentication with Row Level Security, integrate payment systems with Stripe, and deploy with
                automated CI/CD on Vercel. This full-stack fluency allows me to move fast, ship independently,
                and communicate effectively across product, design, and engineering teams.
              </p>

              <p>
                I am particularly drawn to <strong>remote-first companies</strong> that value async communication, autonomy,
                and shipping velocity. Having worked remotely throughout my career, I have developed strong
                self-direction, clear written communication, and the discipline to deliver consistently without
                oversight. I thrive in environments where engineers are trusted to own their work end-to-end.
              </p>

              <p>
                My technical stack — <strong>React, Next.js, Node.js, TypeScript, Supabase, Stripe, and Vercel</strong> — aligns
                closely with the modern tools that high-performing engineering teams rely on. I am eager to bring
                this expertise to your team and contribute to building products that users love.
              </p>

              <p>
                I would welcome the opportunity to discuss how my experience and skills can benefit your
                organization. Thank you for considering my application. I look forward to hearing from you.
              </p>

              <div className="pt-6 space-y-1">
                <p className="text-muted-foreground">Sincerely,</p>
                <p className="font-semibold text-lg">Thomas Perdana</p>
                <p className="text-muted-foreground text-xs">thomas@thomasperdana.com</p>
              </div>
            </div>
          </div>
        </MacWindow>
      </div>
    </Layout>
  );
}
