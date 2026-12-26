import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function AboutEducation() {
  const { bio, stats, education } = portfolioData.about;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About & Education"
          title="Bridging academic research with"
          accentWord="practical engineering"
        />

        {/* 2-Column Layout: Bio + Education Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Bio + Stats */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-[#F5F2EC]/80 dark:bg-white/[0.03] backdrop-blur-sm p-6 sm:p-8 shadow-editorial dark:shadow-editorialDark"
            >
              <p className="text-base sm:text-[17px] leading-[1.8] text-[#292524] dark:text-[#E7E3DA]">
                {bio}
              </p>
            </motion.div>

            {/* 4-Card Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-white/[0.04] p-4 sm:p-5 shadow-sm hover:-translate-y-0.5 hover:border-[#C98A18]/50 dark:hover:border-[#E5A93C]/50 transition-all"
                >
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#C98A18] dark:text-[#E5A93C] tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] leading-snug">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-[11px] text-[#57534E] dark:text-[#A8A29E] leading-tight">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Compact Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-white/[0.03] backdrop-blur-sm p-6 sm:p-7 shadow-editorial dark:shadow-editorialDark"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C98A18]/12 dark:bg-[#E5A93C]/15 text-[#C98A18] dark:text-[#E5A93C]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                Education
              </h3>
            </div>

            <ol className="relative border-l-2 border-stone-200 dark:border-white/15 ml-3 space-y-6">
              {education.map((edu) => (
                <li key={`${edu.institution}-${edu.degree}`} className="pl-6 relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 ${
                      edu.highlight
                        ? 'bg-[#C98A18] dark:bg-[#E5A93C] border-[#FAF9F6] dark:border-[#0F1117] ring-4 ring-[#C98A18]/20 dark:ring-[#E5A93C]/20'
                        : 'bg-stone-300 dark:bg-stone-600 border-[#FAF9F6] dark:border-[#0F1117]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C98A18] dark:text-[#E5A93C]">
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      {edu.result}
                    </span>
                  </div>

                  <h4 className="mt-1.5 font-display text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    {edu.institution}
                  </h4>
                  {edu.department && (
                    <p className="text-sm font-medium text-[#57534E] dark:text-[#D6D3CD]">
                      {edu.department}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                    {edu.degree}
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
