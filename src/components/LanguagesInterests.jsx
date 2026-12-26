import { motion } from 'framer-motion';
import { BookOpen, Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function LanguagesInterests() {
  const { languages, interests } = portfolioData.languagesAndInterests;

  return (
    <section
      aria-label="Languages and Interests"
      className="py-12 sm:py-16 border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 backdrop-blur-sm p-6 sm:p-7 shadow-editorial dark:shadow-editorialDark grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
        >
          {/* Languages */}
          <div className="md:col-span-5 md:border-r md:border-stone-200/80 md:dark:border-white/10 md:pr-6">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-4 w-4 text-[#C98A18] dark:text-[#E5A93C]" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#57534E] dark:text-[#A8A29E]">
                Languages
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF9F6] dark:bg-white/[0.05] border border-stone-200/90 dark:border-white/10 text-sm"
                >
                  <span className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {lang.name}
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#57534E] dark:text-[#A8A29E]">
                Interests
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center px-3.5 py-2 rounded-xl text-sm font-medium bg-[#FAF9F6] dark:bg-white/[0.05] text-[#292524] dark:text-[#E7E3DA] border border-stone-200/90 dark:border-white/10"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
