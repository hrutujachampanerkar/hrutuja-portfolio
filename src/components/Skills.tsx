import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-pink-300/90">
              02 · Skills
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50">
              Core toolkit
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="border-t border-white/[0.08] pt-5"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-pink-400/35 hover:text-pink-100"
                    >
                      <span>{item.name}</span>
                      {item.tag && (
                        <span className="font-mono text-[10px] text-lavenderMuted/90">
                          · {item.tag}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
