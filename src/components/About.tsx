import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 md:grid-cols-12 md:items-start"
        >
          <div className="md:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-pink-300/90">
              01 · About
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50">
              A little about <span className="text-pink-300">me</span>.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-[15.5px] leading-[1.8] text-slate-300">
            <p>{PROFILE.aboutSummary}</p>
            <p className="text-slate-400">{PROFILE.aboutFocus}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
