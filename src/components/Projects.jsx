import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  HeartHandshake,
  Pill,
  ScanEye,
  Sprout,
  Star,
  Users,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  Sprout,
  HeartHandshake,
  Pill,
  ScanEye,
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((project) =>
          project.categories.includes(activeCategory)
        );

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-[#F4F0E8]/60 dark:bg-white/[0.015] border-t border-stone-200/70 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured"
              accentWord="Projects"
              subtitle="Full-stack web applications, applied AI workflows, and real-time computer vision integrations."
            />
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {portfolioData.projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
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

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = iconMap[project.icon] || Sprout;
              const isLive = project.action.type === 'live';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32 }}
                  className={`group flex flex-col rounded-2xl overflow-hidden border bg-white dark:bg-[#151822]/90 backdrop-blur-sm shadow-editorial dark:shadow-editorialDark transition-all duration-300 hover:-translate-y-1 ${
                    project.featured
                      ? 'md:col-span-2 border-[#C98A18]/45 dark:border-[#E5A93C]/40'
                      : 'border-stone-200/90 dark:border-white/10 hover:border-[#C98A18]/45 dark:hover:border-[#E5A93C]/45'
                  }`}
                >
                  {/* Refined Editorial Card Header */}
                  <div
                    className={`relative px-6 py-5 bg-gradient-to-r ${project.gradient} border-b border-stone-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 dark:bg-[#0F1117]/80 border border-stone-200/80 dark:border-white/10 text-[#C98A18] dark:text-[#E5A93C] shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#C98A18] text-white dark:bg-[#E5A93C] dark:text-[#0F1117]">
                            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                            Featured
                          </span>
                        )}
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/80 dark:bg-[#0F1117]/65 text-[#44403C] dark:text-[#D6D3CD] border border-stone-200/80 dark:border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isLive && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]">
                        <span className="h-2 w-2 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]" aria-hidden="true" />
                        Live Deployment
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-snug">
                      {project.title}
                    </h3>

                    {project.role && (
                      <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#C98A18] dark:text-[#E5A93C]">
                        {project.role}
                      </p>
                    )}

                    <p className="mt-3.5 text-sm sm:text-[15px] text-[#57534E] dark:text-[#A8A29E] leading-relaxed flex-1">
                      {project.summary}
                    </p>

                    {project.collaborators && (
                      <p className="mt-4 inline-flex items-start gap-2 text-xs sm:text-sm text-[#44403C] dark:text-[#D6D3CD] bg-[#FAF9F6] dark:bg-white/[0.04] px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-white/10">
                        <Users
                          className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{project.collaborators}</span>
                      </p>
                    )}

                    {/* Action Row */}
                    <div className="mt-6 pt-4 border-t border-stone-200/70 dark:border-white/10 flex items-center justify-between gap-3">
                      <a
                        href={project.action.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isLive
                            ? 'bg-[#C98A18] hover:bg-[#b27811] text-white dark:bg-[#E5A93C] dark:hover:bg-[#f0bc58] dark:text-[#0F1117]'
                            : 'bg-[#FAF9F6] hover:bg-[#1C1917] text-[#1C1917] hover:text-[#FAF9F6] dark:bg-white/5 dark:text-[#F5F2EB] dark:hover:bg-[#E5A93C] dark:hover:text-[#0F1117] border border-stone-200 dark:border-white/10'
                        }`}
                      >
                        {isLive ? (
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Github className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{project.action.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      </a>
                    </div>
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
