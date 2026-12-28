"use client";

import {
  BarChart3,
  Cpu,
  ExternalLink,
  GitBranch,
  Puzzle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Github } from "@/components/icons";

const TECH_STACK = [
  "Next.js",
  "Tailwind CSS",
  "Auth.js",
  "FastAPI",
  "Neon Postgres",
  "Docker",
  "Semgrep",
  "Trivy",
  "Manifest V3",
];

export function VibeGuard() {
  return (
    <div className="bg-gradient-to-b from-[#1a110a] to-[#0a0a0a] border border-[#ff6b00]/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-accent/10 rounded-xl border border-accent/20">
              <ShieldCheck className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-3xl font-bold text-white tracking-tight">
              VibeGuard
            </h3>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>Live • December 2026</span>
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium bg-[#ff6b00]/5 border border-[#ff6b00]/20 text-[#ff6b00]/90 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Tagline, Description & Video Demo */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-12 items-center">
          <div className="flex-1">
            <p className="text-zinc-300 leading-relaxed text-lg mb-4">
              Security &amp; Product Quality Workbench for AI-Generated &amp;
              Fast-Moving Apps
            </p>
            <p className="text-zinc-400 leading-relaxed">
              A full-stack security auditing platform and companion browser
              extension that audits deployed URLs and GitHub repositories for
              missing auth checks, exposed secrets, CVEs, and
              misconfigurations—returning copy-ready AI fix prompts and an
              independent Mode C product viability scorecard.
            </p>
          </div>

          {/* Video Demo Frame */}
          <div className="w-full lg:w-[400px] xl:w-[480px] shrink-0 rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(255,107,0,0.1)] bg-black relative aspect-video">
            <video
              src="/videos/VibeGuard%20Demo.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              className="w-full h-full object-cover"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Key Highlights Grid */}
        <div className="mb-12">
          <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-accent" />
            Key Highlights &amp; Capabilities
          </h4>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-black/40 border border-[#ff6b00]/10 hover:border-[#ff6b00]/30 transition-colors p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-5 h-5 text-accent shrink-0" />
                <h5 className="text-white font-medium">
                  Live URL Audit (&lt;2s)
                </h5>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Scans deployed URLs for security headers, CSP, and
                misconfigurations with one-click copy-ready fix prompts.
              </p>
            </div>

            <div className="bg-black/40 border border-[#ff6b00]/10 hover:border-[#ff6b00]/30 transition-colors p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <GitBranch className="w-5 h-5 text-accent shrink-0" />
                <h5 className="text-white font-medium">
                  Deep GitHub / ZIP Repo Scans
                </h5>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Hybrid static + CVE + secret entropy scanning (Semgrep, Trivy)
                paired with an LLM semantic logic review.
              </p>
            </div>

            <div className="bg-black/40 border border-[#ff6b00]/10 hover:border-[#ff6b00]/30 transition-colors p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <BarChart3 className="w-5 h-5 text-accent shrink-0" />
                <h5 className="text-white font-medium">
                  Product &amp; Uniqueness Report
                </h5>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Independent Mode C scorecard evaluating market risks,
                positioning, and viability.
              </p>
            </div>

            <div className="bg-black/40 border border-[#ff6b00]/10 hover:border-[#ff6b00]/30 transition-colors p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <Puzzle className="w-5 h-5 text-accent shrink-0" />
                <h5 className="text-white font-medium">
                  Companion Browser Extension
                </h5>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Manifest V3 Chrome/Edge Side Panel with deep-linking (
                <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/5 text-accent/90 border border-white/10">
                  ?scan=&lt;id&gt;
                </code>
                ) straight into full web reports.
              </p>
            </div>
          </div>
        </div>

        {/* What Makes VibeGuard Different */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Cpu className="w-5 h-5 text-accent" />
            <h4 className="text-lg font-semibold text-white">
              What Makes VibeGuard Different
            </h4>
          </div>
          <div className="space-y-4">
            <div className="p-6 bg-black/40 border border-[#ff6b00]/10 hover:border-[#ff6b00]/30 transition-colors rounded-2xl">
              <h5 className="text-white font-medium mb-2">
                1. Built for AI-Generated (&quot;Vibe-Coded&quot;) Apps
              </h5>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Traditional security scanners dump walls of raw, noisy alerts
                meant for dedicated AppSec teams. VibeGuard combines static,
                CVE, and secret entropy scanning (Semgrep, Trivy) with an LLM
                semantic logic audit—and turns every real finding into a
                one-click, copy-ready fix prompt you can paste straight back
                into Cursor, Claude, or Lovable.
              </p>
            </div>
            <div className="p-6 bg-black/40 border border-[#ff6b00]/10 hover:border-[#ff6b00]/30 transition-colors rounded-2xl">
              <h5 className="text-white font-medium mb-2">
                2. Security + Product Viability in One Workbench
              </h5>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Shipping a secure app that nobody needs still fails. Beyond
                catching missing auth checks and exposed secrets, VibeGuard
                generates an independent Mode C Product &amp; Uniqueness Report
                evaluating positioning, market risks, and differentiation—all
                accessible from the web app or the companion Manifest V3 browser
                extension.
              </p>
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
          <a
            href="https://github.com/Yug-Dave020/VibeGuard"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all"
          >
            <Github className="w-4 h-4" />
            View Repository
          </a>
          <a
            href="https://vibe-guard-delta.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-brand-dark bg-accent hover:bg-accent/90 rounded-lg transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
