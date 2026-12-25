import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { PROFILE } from './data/portfolio';

export default function App() {
  const [resumeToast, setResumeToast] = useState(false);

  return (
    <div className="relative min-h-screen bg-charcoal text-slate-100">
      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero onResumeNotice={() => setResumeToast(true)} />
          <About />
          <Skills />
          <Projects />
          <Credentials />
          <Contact onResumeNotice={() => setResumeToast(true)} />
        </main>

        <footer className="border-t border-white/[0.06] py-8">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 sm:flex-row sm:px-8 text-xs text-slate-500">
            <span>{PROFILE.displayName}</span>
            <span>{PROFILE.location}</span>
          </div>
        </footer>
      </div>

      {/* Honest Resume Notice */}
      <AnimatePresence>
        {resumeToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl border border-pink-400/30 bg-[#121420]/95 p-4 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" />
              <div className="text-xs leading-relaxed text-slate-300">
                <p className="font-semibold text-pink-200">Resume PDF pending</p>
                <p className="mt-1 text-slate-400">
                  Place your PDF at <code className="text-slate-200">public/resume.pdf</code>{' '}
                  and set <code className="text-slate-200">resumeUrl: '/resume.pdf'</code> in{' '}
                  <code className="text-slate-200">src/data/portfolio.ts</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeToast(false)}
                className="text-slate-500 hover:text-slate-200"
                aria-label="Dismiss notice"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
