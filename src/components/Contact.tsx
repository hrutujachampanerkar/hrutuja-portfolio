import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  onResumeNotice: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onResumeNotice }) => {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="surface-card rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-pink-300/90">
            04 · Contact
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 leading-tight">
            Let&apos;s Connect &amp; Build Something{' '}
            <span className="text-pink-300">Meaningful</span>.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
            Open to Data Analyst, Business Intelligence, and Data Science internships or
            collaborations.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-pink-400 px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-pink-300"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {PROFILE.links.linkedin ? (
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-pink-400/45 hover:text-pink-200"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-5 py-2.5 text-xs font-mono text-slate-400"
                title="Add your LinkedIn URL in src/data/portfolio.ts"
              >
                <Linkedin className="h-3.5 w-3.5 text-slate-500" />
                LinkedIn (Pending URL)
              </span>
            )}

            {PROFILE.links.email && (
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-pink-400/45 hover:text-pink-200"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.links.email}
              </a>
            )}

            {PROFILE.links.resumeUrl ? (
              <a
                href={PROFILE.links.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-pink-400/45 hover:text-pink-200"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={onResumeNotice}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-pink-400/45 hover:text-pink-200"
              >
                <Download className="h-4 w-4 text-pink-300/90" />
                Resume
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
