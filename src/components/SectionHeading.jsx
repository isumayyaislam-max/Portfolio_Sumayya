import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, accentWord, subtitle, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={align === 'center' ? 'text-center max-w-2xl mx-auto mb-12' : 'mb-10 md:mb-12'}
    >
      <div
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C98A18] dark:text-[#E5A93C] mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-[2px] w-6 rounded-full bg-[#C98A18] dark:bg-[#E5A93C]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
        {title}{' '}
        {accentWord && (
          <span className="font-serif italic font-medium text-[#C98A18] dark:text-[#E5A93C]">
            {accentWord}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[#57534E] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
