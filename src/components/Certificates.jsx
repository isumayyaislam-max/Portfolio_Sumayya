import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, FileText, Hash } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Certificates({ onOpenPdf }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredCertificates =
    activeFilter === 'All'
      ? portfolioData.certificates
      : portfolioData.certificates.filter((cert) => cert.category === activeFilter);

  return (
    <section
      id="certificates"
      className="py-16 sm:py-24 bg-[#F4F0E8]/60 dark:bg-white/[0.015] border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Credentials & Recognitions"
              title="Verified"
              accentWord="Certificates"
              subtitle="Preview every certificate directly in the built-in viewer or verify credentials with issuing institutions."
            />
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter certificates by issuer group"
            className="flex flex-wrap gap-2"
          >
            {portfolioData.certificateCategories.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#1C1917] text-[#FAF9F6] dark:bg-[#E5A93C] dark:text-[#0F1117] shadow-sm'
                      : 'bg-white dark:bg-white/5 text-[#57534E] dark:text-[#A8A29E] border border-stone-200 dark:border-white/10 hover:border-[#C98A18]/60 dark:hover:border-[#E5A93C]/60 hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert) => {
              const isFeaturedWide = cert.id === 'google-ai-cert';

              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32 }}
                  className={`flex flex-col rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 backdrop-blur-sm p-6 sm:p-7 shadow-editorial dark:shadow-editorialDark hover:border-[#C98A18]/45 dark:hover:border-[#E5A93C]/45 transition-all ${
                    isFeaturedWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C98A18]/12 text-[#C98A18] dark:bg-[#E5A93C]/15 dark:text-[#E5A93C]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert.category}</span>
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      {cert.credentialId && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]">
                          <Hash className="h-3 w-3" aria-hidden="true" />
                          <span>{cert.credentialId}</span>
                        </span>
                      )}
                      {cert.date && (
                        <span className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
                          {cert.date}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Issuer */}
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#44403C] dark:text-[#D6D3CD]">
                    {cert.issuer}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                    {cert.meta}
                  </p>

                  {/* Summary */}
                  {cert.summary && (
                    <p
                      className={`mt-3.5 text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed ${
                        cert.curriculumItems && cert.curriculumItems.length > 0 ? '' : 'mb-5'
                      }`}
                    >
                      {cert.summary}
                    </p>
                  )}

                  {/* Courses / Tracks List */}
                  {cert.curriculumItems && cert.curriculumItems.length > 0 && (
                    <div className="mt-4 mb-5 pt-4 border-t border-stone-200/70 dark:border-white/10">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] mb-2.5">
                        {cert.curriculumTitle}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.curriculumItems.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-[#FAF9F6] dark:bg-white/[0.05] text-[#292524] dark:text-[#E7E3DA] border border-stone-200/80 dark:border-white/10"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer Actions */}
                  <div className="mt-auto pt-5 border-t border-stone-200/70 dark:border-white/10 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPdf({
                          title: cert.title,
                          url: cert.pdfUrl,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#1C1917] hover:bg-[#C98A18] text-[#FAF9F6] dark:bg-[#E5A93C] dark:hover:bg-[#f0bc58] dark:text-[#0F1117] transition-colors"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>Preview PDF</span>
                    </button>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#0F766E]/35 dark:border-[#14B8A6]/35 bg-[#0F766E]/8 dark:bg-[#14B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E] hover:text-white dark:hover:bg-[#14B8A6] dark:hover:text-[#0F1117] transition-colors"
                      >
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
