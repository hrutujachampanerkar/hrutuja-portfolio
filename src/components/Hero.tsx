import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onResumeNotice: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onResumeNotice }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {/* Minimal Location eyebrow */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
            <MapPin className="h-3 w-3 text-pink-300/90" />
            <span>{PROFILE.location}</span>
          </div>

          {/* Name */}
          <h1 className="font-display text-4xl font-bold tracking-[0.02em] text-slate-50 sm:text-6xl lg:text-[4.25rem] leading-[1.06]">
            {PROFILE.fullName.split(' ')[0]}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-pink-200 to-lavenderMuted">
              {PROFILE.fullName.split(' ')[1]}
            </span>
          </h1>

          {/* Role */}
          <p className="mt-5 font-mono text-sm sm:text-[15px] tracking-wide text-slate-300">
            Aspiring <span className="text-pink-300">Data Analyst</span>
            <span className="mx-2.5 text-slate-600">|</span>
            Data Science Enthusiast
          </p>

          {/* Natural Intro */}
          <p className="mt-7 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.75] text-slate-400">
            {PROFILE.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-pink-400 px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-pink-300 shadow-[0_0_28px_-6px_rgba(244,114,182,0.55)]"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            {PROFILE.links.resumeUrl ? (
              <a
                href={PROFILE.links.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-100 transition hover:border-pink-400/45 hover:text-pink-200"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={onResumeNotice}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-pink-400/45 hover:text-pink-200"
              >
                <Download className="h-4 w-4 text-pink-300/90" />
                Download Resume
              </button>
            )}
          </div>

          {/* Minimal Social Icons */}
          <div className="mt-9 flex items-center gap-4">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-pink-400/40 hover:text-pink-200"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            {PROFILE.links.linkedin ? (
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-pink-400/40 hover:text-pink-200"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="LinkedIn link pending"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.015] px-3.5 py-2 text-xs text-slate-500 transition hover:border-white/20 hover:text-slate-300"
                title="Add your LinkedIn URL in src/data/portfolio.ts"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
