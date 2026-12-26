import { motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Leadership"
          title="Industry & Campus"
          accentWord="Journey"
          subtitle="Hands-on software internship experience alongside student leadership and academic event hosting."
        />

        <div className="relative">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-6 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#C98A18] via-stone-300 to-stone-200 dark:from-[#E5A93C] dark:via-white/15 dark:to-white/5"
          />

          <div className="space-y-6 sm:space-y-8">
            {portfolioData.experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative sm:pl-16"
              >
                {/* Timeline Dot */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:flex absolute left-[13px] top-6 h-7 w-7 items-center justify-center rounded-full border-2 ${
                    idx === 0
                      ? 'bg-[#C98A18] dark:bg-[#E5A93C] border-[#FAF9F6] dark:border-[#0F1117] text-white dark:text-[#0F1117] shadow-amberGlow'
                      : 'bg-white dark:bg-[#151822] border-[#C98A18]/60 dark:border-[#E5A93C]/60 text-[#C98A18] dark:text-[#E5A93C]'
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                </div>

                {/* Experience Card */}
                <div className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 backdrop-blur-sm p-6 sm:p-8 shadow-editorial dark:shadow-editorialDark hover:border-[#C98A18]/45 dark:hover:border-[#E5A93C]/45 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                          {exp.organization}
                        </h3>
                        {exp.department && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#C98A18]/12 text-[#C98A18] dark:bg-[#E5A93C]/15 dark:text-[#E5A93C]">
                            Department: {exp.department}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-display text-base font-semibold text-[#44403C] dark:text-[#D6D3CD]">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#FAF9F6] dark:bg-white/5 text-[#44403C] dark:text-[#D6D3CD] border border-stone-200 dark:border-white/10">
                        <Calendar className="h-3.5 w-3.5 text-[#C98A18] dark:text-[#E5A93C]" aria-hidden="true" />
                        <span>{exp.dates}</span>
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]">
                        {exp.mode}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <p className="mt-4 text-sm sm:text-[15px] text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                    {exp.highlights}
                  </p>

                  {/* Structured Metadata (Campus365 Internship Details) */}
                  {(exp.office || exp.supervisor || exp.affiliation) && (
                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-stone-200/70 dark:border-white/10 text-xs sm:text-sm text-[#44403C] dark:text-[#D6D3CD]">
                      {exp.office && (
                        <div className="flex items-start gap-2.5">
                          <MapPin
                            className="h-4 w-4 text-[#C98A18] dark:text-[#E5A93C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                              Office:{' '}
                            </strong>
                            {exp.office}
                          </span>
                        </div>
                      )}

                      {exp.supervisor && (
                        <div className="flex items-start gap-2.5">
                          <UserCheck
                            className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                              Industry Supervisor:{' '}
                            </strong>
                            {exp.supervisor}
                          </span>
                        </div>
                      )}

                      {exp.affiliation && (
                        <div className="md:col-span-2 flex items-start gap-2.5">
                          <Building2
                            className="h-4 w-4 text-[#C98A18] dark:text-[#E5A93C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{exp.affiliation}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
