import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  Code2,
  BrainCircuit,
  Database,
  Users,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="py-16 sm:py-24 bg-[#F4F0E8]/60 dark:bg-white/[0.015] border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical"
          accentWord="Skills"
          subtitle="Core languages, machine learning research pipelines, engineering tools, and leadership competencies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.skills.map((group, idx) => {
            const Icon = iconMap[group.icon] || Code2;
            const isTeal = group.accent === 'teal';

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 backdrop-blur-sm p-6 sm:p-7 shadow-editorial dark:shadow-editorialDark hover:border-[#C98A18]/45 dark:hover:border-[#E5A93C]/45 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                      isTeal
                        ? 'bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]'
                        : 'bg-[#C98A18]/12 text-[#C98A18] dark:bg-[#E5A93C]/15 dark:text-[#E5A93C]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-[#FAF9F6] dark:bg-white/[0.06] text-[#292524] dark:text-[#E7E3DA] border border-stone-200/90 dark:border-white/10 hover:border-[#C98A18]/60 dark:hover:border-[#E5A93C]/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
