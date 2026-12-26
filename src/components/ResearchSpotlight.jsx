import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, BadgeCheck, Database, FileText, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function ResearchSpotlight({ onOpenPdf }) {
  const { research } = portfolioData;

  return (
    <section
      id="research"
      className="py-16 sm:py-24 border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Research & Thesis Spotlight"
          title="IEEE Symposium"
          accentWord="Research"
          subtitle="Connecting runtime log anomalies with source-level technical debt across software evolution."
        />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-[#C98A18]/35 dark:border-[#E5A93C]/30 bg-gradient-to-br from-white via-[#FCFBF8] to-[#F6EFE2] dark:from-[#151822] dark:via-[#141720] dark:to-[#1B1813] p-6 sm:p-9 lg:p-10 shadow-editorial dark:shadow-editorialDark"
        >
          {/* Decorative subtle corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#C98A18]/12 dark:bg-[#E5A93C]/12 blur-3xl"
          />

          {/* Top Verification Badge */}
          <div className="relative flex flex-wrap items-center justify-between gap-4 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF] border border-[#0F766E]/25 dark:border-[#14B8A6]/30">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{research.badge}</span>
            </span>
          </div>

          {/* Paper Title & Authors */}
          <div className="relative max-w-4xl">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] leading-snug">
              {research.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#44403C] dark:text-[#D6D3CD]">
              <span className="font-semibold text-[#57534E] dark:text-[#A8A29E] mr-2">Authors:</span>
              {research.authors.map((author, index) => (
                <span key={author.name}>
                  <span
                    className={
                      author.isSelf
                        ? 'font-bold text-[#1C1917] dark:text-[#F5F2EB] underline decoration-[#C98A18] dark:decoration-[#E5A93C] decoration-2 underline-offset-4'
                        : 'font-medium'
                    }
                  >
                    {author.name}
                  </span>
                  {index < research.authors.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>

            <p className="mt-2.5 text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              {research.venue}
            </p>
          </div>

          {/* 5-Stage Pipeline Diagram */}
          <div className="relative mt-8 pt-7 border-t border-stone-200/80 dark:border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-[#C98A18] dark:text-[#E5A93C]" aria-hidden="true" />
              <h4 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#57534E] dark:text-[#A8A29E]">
                5-Stage Research Pipeline
              </h4>
            </div>

            <div
              role="list"
              aria-label="5-stage research pipeline from Drain log parsing to Flan-T5 synthesis"
              className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5 lg:gap-1.5"
            >
              {research.pipeline.map((stage, idx) => (
                <div
                  key={stage.name}
                  role="listitem"
                  className="flex flex-col lg:flex-row items-center flex-1 min-w-0"
                >
                  <div className="w-full rounded-2xl border border-stone-200/90 dark:border-white/12 bg-white/95 dark:bg-[#0F1117]/80 px-4 py-3.5 text-left lg:text-center shadow-sm hover:border-[#C98A18]/60 dark:hover:border-[#E5A93C]/60 transition-colors">
                    <span className="inline-block text-[11px] font-bold tracking-widest uppercase text-[#C98A18] dark:text-[#E5A93C]">
                      Stage {stage.step}
                    </span>
                    <p className="mt-0.5 font-display text-sm sm:text-[15px] font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
                      {stage.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#57534E] dark:text-[#A8A29E]">
                      {stage.role}
                    </p>
                  </div>

                  {idx < research.pipeline.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center py-1 lg:py-0 lg:px-1.5 text-[#C98A18] dark:text-[#E5A93C] shrink-0"
                    >
                      <ArrowRight className="hidden lg:block h-4 w-4" />
                      <ArrowDown className="block lg:hidden h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Proof-of-Concept Metrics Row */}
          <div className="relative mt-8 pt-7 border-t border-stone-200/80 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h4 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#57534E] dark:text-[#A8A29E]">
                Proof-of-Concept Results
              </h4>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-stone-100 dark:bg-white/5 text-[#44403C] dark:text-[#D6D3CD] border border-stone-200 dark:border-white/10">
                <Database className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>
                  Dataset: <code className="font-mono text-[11px]">Hadoop_2k.log</code> &amp;{' '}
                  <code className="font-mono text-[11px]">apache/hadoop</code> (
                  <code className="font-mono text-[11px]">branch-2.7</code>)
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {research.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white/90 dark:bg-white/[0.04] p-4"
                >
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="relative mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onOpenPdf({
                  title: research.certificate.title,
                  url: research.certificate.pdfUrl,
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-display font-semibold text-sm bg-[#1C1917] hover:bg-[#C98A18] text-[#FAF9F6] dark:bg-[#E5A93C] dark:hover:bg-[#f0bc58] dark:text-[#0F1117] transition-colors shadow-sm"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{research.certificate.buttonLabel}</span>
            </button>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
