import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject, PROFILE } from '../data/portfolio';

const BankingFraudVisual: React.FC = () => (
  <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#14111C] via-[#0E1019] to-[#0A0B10] p-6 flex flex-col justify-between">
    <div
      className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-[70px]"
      style={{ background: 'rgba(244, 114, 182, 0.16)' }}
    />
    <div className="relative flex items-center justify-between font-mono text-[10px] text-slate-400">
      <span className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-pink-400" />
        vaultsense / risk-monitor
      </span>
      <span className="text-slate-500">Illustrative UI</span>
    </div>

    <div className="relative my-6 grid grid-cols-12 gap-2 items-end h-28">
      {[28, 36, 30, 54, 42, 68, 46, 86, 52, 38, 60, 44].map((h, i) => (
        <div key={i} className="col-span-1 flex flex-col items-center justify-end h-full">
          <div
            className={`w-full rounded-t-sm transition-all duration-500 ${
              h >= 75
                ? 'bg-gradient-to-t from-pink-500/80 to-pink-300'
                : h >= 54
                ? 'bg-lavenderMuted/55'
                : 'bg-white/10'
            }`}
            style={{ height: `${h}%` }}
          />
        </div>
      ))}
    </div>

    <div className="relative flex items-center justify-between border-t border-white/[0.07] pt-3.5 font-mono text-[10.5px]">
      <span className="text-slate-400">Star Schema · ETL · Isolation Forest</span>
      <span className="rounded-full bg-pink-400/10 border border-pink-400/25 px-2.5 py-0.5 text-pink-300">
        Alert Triage
      </span>
    </div>
  </div>
);

const EcommerceVisual: React.FC = () => (
  <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#111320] via-[#0D101B] to-[#0A0B11] p-6 flex flex-col justify-between">
    <div
      className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full blur-[70px]"
      style={{ background: 'rgba(167, 139, 250, 0.16)' }}
    />
    <div className="relative flex items-center justify-between font-mono text-[10px] text-slate-400">
      <span className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-lavenderMuted" />
        ecommerce-bi / overview
      </span>
      <span className="text-slate-500">Illustrative UI</span>
    </div>

    {/* Smooth SVG Area Curve */}
    <div className="relative my-5 h-28 w-full">
      <svg viewBox="0 0 400 110" className="h-full w-full overflow-visible" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ecomGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 0 88 C 50 82, 70 60, 120 66 C 170 72, 195 36, 250 42 C 300 47, 330 22, 400 14 L 400 110 L 0 110 Z"
          fill="url(#ecomGrad)"
        />
        <path
          d="M 0 88 C 50 82, 70 60, 120 66 C 170 72, 195 36, 250 42 C 300 47, 330 22, 400 14"
          fill="none"
          stroke="url(#ecomStroke)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="ecomStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <div className="relative grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3.5 font-mono text-[10px] text-slate-400">
      <span className="rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-center border border-white/[0.05]">
        Sales KPI
      </span>
      <span className="rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-center border border-white/[0.05]">
        CLV Segments
      </span>
      <span className="rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-center border border-white/[0.05]">
        Order Export
      </span>
    </div>
  </div>
);

const StartupGrowthVisual: React.FC = () => {
  const stages = [
    { label: '01 · Source', value: 'World Bank Macro CSV' },
    { label: '02 · Warehouse', value: 'Snowflake SQL DDL' },
    { label: '03 · Transform', value: 'dbt Core Models' },
    { label: '04 · Insights', value: 'Power BI & Tableau' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#11121C] via-[#13111E] to-[#0E1019] p-5 sm:p-6">
      <div
        className="pointer-events-none absolute inset-y-0 left-1/3 w-72 blur-[85px]"
        style={{ background: 'rgba(244, 114, 182, 0.1)' }}
      />
      <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, idx) => (
          <div
            key={s.label}
            className="rounded-xl border border-white/[0.07] bg-charcoal/65 px-4 py-3.5 flex flex-col gap-1"
          >
            <span className="font-mono text-[10px] text-pink-300/85">
              {s.label}
              {idx < stages.length - 1 && (
                <span className="hidden lg:inline float-right text-slate-600">→</span>
              )}
            </span>
            <span className="text-xs font-medium text-slate-200">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectMeta: React.FC<{ project: FeaturedProject }> = ({ project }) => (
  <div className="flex flex-col justify-center gap-4">
    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
      <span className="text-pink-300">{project.index}</span>
      <span className="text-slate-600">/</span>
      <span className="text-slate-400">{project.status}</span>
    </div>

    <div>
      <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-slate-50">
        {project.title}
      </h3>
      <p className="mt-1 font-mono text-xs text-lavenderMuted/90">{project.subtitle}</p>
    </div>

    <p className="text-[14.5px] leading-[1.75] text-slate-400">{project.description}</p>

    <div className="flex flex-wrap gap-1.5 pt-1">
      {project.technologies.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
        >
          {tech}
        </span>
      ))}
    </div>

    <div className="flex flex-wrap items-center gap-3 pt-2">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-100 transition hover:border-pink-400/50 hover:text-pink-200"
      >
        <Github className="h-3.5 w-3.5" />
        View Repository
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
      <span className="font-mono text-[10.5px] text-slate-500">{project.dataNote}</span>
    </div>
  </div>
);

export const Projects: React.FC = () => {
  const [fraud, ecom, startup] = FEATURED_PROJECTS;

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-14">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-pink-300/90">
            03 · Selected Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50">
            Three featured projects
          </h2>
        </div>

        <div className="space-y-16">
          {/* Showcase 01: Image Left / Copy Right */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-card rounded-3xl p-6 sm:p-8 grid gap-8 lg:grid-cols-12 items-center"
          >
            <div className="lg:col-span-6 h-full">
              <BankingFraudVisual />
            </div>
            <div className="lg:col-span-6">
              <ProjectMeta project={fraud} />
            </div>
          </motion.article>

          {/* Showcase 02: Copy Left / Image Right */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-card rounded-3xl p-6 sm:p-8 grid gap-8 lg:grid-cols-12 items-center"
          >
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ProjectMeta project={ecom} />
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 h-full">
              <EcommerceVisual />
            </div>
          </motion.article>

          {/* Showcase 03: Panoramic Pipeline Top / Editorial Copy Below */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-card rounded-3xl p-6 sm:p-8 space-y-7"
          >
            <StartupGrowthVisual />
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                  <span className="text-pink-300">{startup.index}</span>
                  <span className="text-slate-600">/</span>
                  <span className="text-slate-400">{startup.status}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-slate-50">
                  {startup.title}
                </h3>
                <p className="text-[14.5px] leading-[1.75] text-slate-400">
                  {startup.description}
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
                <div className="flex flex-wrap gap-1.5 lg:justify-end">
                  {startup.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={startup.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-100 transition hover:border-pink-400/50 hover:text-pink-200"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Single Clean GitHub Link */}
        <div className="mt-14 text-center">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-pink-400/35 bg-pink-400/10 px-6 py-3 text-sm font-medium text-pink-200 transition hover:border-pink-300 hover:bg-pink-400/15"
          >
            Explore All Projects on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
