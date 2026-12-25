import React from 'react';
import { motion } from 'framer-motion';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
} from '../data/portfolio';

export const Credentials: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 md:grid-cols-3 border-t border-white/[0.08] pt-14"
        >
          {/* Experience & Education */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-300/90">
                Experience
              </h3>
              <ul className="space-y-3">
                {EXPERIENCE.map((exp) => (
                  <li key={exp.role} className="space-y-0.5">
                    <p className="text-sm font-semibold text-slate-100">{exp.role}</p>
                    <p className="text-xs text-slate-400">{exp.company}</p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {exp.period} · {exp.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/[0.06] pt-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-300/90">
                Education
              </h3>
              <ul className="space-y-4">
                {EDUCATION.map((ed) => (
                  <li key={ed.degree} className="space-y-0.5">
                    <p className="text-sm font-semibold text-slate-100">{ed.degree}</p>
                    <p className="text-xs text-slate-400">{ed.institution}</p>
                    <p className="font-mono text-[11px] text-pink-200/80">{ed.meta}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-300/90">
              Certifications
            </h3>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title} className="space-y-0.5">
                  <p className="text-xs font-medium text-slate-200">{c.title}</p>
                  <p className="font-mono text-[10.5px] text-slate-500">{c.issuer}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Achievements & Languages */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-300/90">
                Achievements
              </h3>
              <ul className="space-y-3">
                {ACHIEVEMENTS.map((a) => (
                  <li
                    key={a.title}
                    className="flex items-start gap-2.5 text-xs font-medium text-slate-200"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400" />
                    <span>{a.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/[0.06] pt-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-300/90">
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 text-[11px] text-slate-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
