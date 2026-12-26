import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';

export default function Hero() {
  const { brand, socials } = portfolioData;
  const portraitSrc = resolveAsset(brand.portrait);
  const resumeHref = resolveAsset(brand.resumePdf);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle warm editorial atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#C98A18]/10 dark:bg-[#E5A93C]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[320px] w-[320px] rounded-full bg-[#0F766E]/8 dark:bg-[#14B8A6]/8 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#0F766E]/25 bg-[#0F766E]/10 dark:border-[#14B8A6]/30 dark:bg-[#14B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF] text-xs sm:text-sm font-medium mb-6">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0F766E] dark:bg-[#2DD4BF]" />
              </span>
              <span>{brand.statusBadge}</span>
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] leading-[1.08]">
              {brand.fullName}
            </h1>

            {/* Headline */}
            <p className="mt-3 text-xl sm:text-2xl font-display font-semibold text-[#C98A18] dark:text-[#E5A93C] leading-snug">
              Software Developer{' '}
              <span className="font-serif italic font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                &amp;
              </span>{' '}
              Machine Learning Researcher
            </p>

            {/* 2-line Intro */}
            <p className="mt-5 text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] leading-relaxed max-w-2xl">
              {brand.intro}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-semibold text-sm sm:text-base bg-[#C98A18] hover:bg-[#b27811] text-white dark:bg-[#E5A93C] dark:hover:bg-[#f0bc58] dark:text-[#0F1117] shadow-amberGlow transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={resumeHref}
                download={brand.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-semibold text-sm sm:text-base border border-stone-300 dark:border-white/15 bg-white/85 dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Icon Links + Location */}
            <div className="mt-8 pt-6 border-t border-stone-200/80 dark:border-white/10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Sumayya Islam on GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>

                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Sumayya Islam on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>

                <a
                  href={socials.email.href}
                  aria-label="Send an email to Sumayya Islam"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </div>

              <div className="inline-flex items-center gap-2 text-sm text-[#57534E] dark:text-[#A8A29E]">
                <MapPin className="h-4 w-4 text-[#C98A18] dark:text-[#E5A93C] shrink-0" aria-hidden="true" />
                <span>{brand.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Warm offset accent frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[30px] bg-gradient-to-br from-[#C98A18]/25 via-amber-200/20 to-[#0F766E]/15 dark:from-[#E5A93C]/20 dark:via-amber-500/10 dark:to-[#14B8A6]/15 blur-[1px]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-[28px] border-2 border-[#C98A18]/35 dark:border-[#E5A93C]/30 pointer-events-none"
              />

              {/* Portrait Card */}
              <div className="relative rounded-[26px] overflow-hidden border-2 border-[#C98A18]/40 dark:border-[#E5A93C]/35 bg-[#F3EFE8] dark:bg-[#171A23] shadow-amberGlow">
                <div className="aspect-[4/4.3] w-full overflow-hidden">
                  <img
                    src={portraitSrc}
                    alt="Portrait of Sumayya Islam"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="px-4 py-3 bg-white/95 dark:bg-[#151923]/95 backdrop-blur-sm border-t border-stone-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C98A18] dark:text-[#E5A93C]">
                      IIT • Jahangirnagar University
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                      B.Sc. in ICT • IEEE JU Treasurer
                    </p>
                  </div>
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
