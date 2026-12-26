import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function ContactFooter({ onNotify }) {
  const { socials, brand, navLinks, footer } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email.address);
      setCopied(true);
      onNotify?.('Email address copied to clipboard');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Email: ${socials.email.address}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.name
        ? `Portfolio Inquiry from ${formData.name}`
        : 'Portfolio Inquiry — Sumayya Islam'
    );
    const bodyLines = [
      formData.message.trim(),
      '',
      '---',
      formData.name ? `From: ${formData.name}` : null,
      formData.email ? `Reply-to: ${formData.email}` : null,
    ].filter(Boolean);

    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${socials.email.address}?subject=${subject}&body=${body}`;
    onNotify?.('Opening a pre-filled draft in your email client');
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-24 bg-[#F4F0E8]/60 dark:bg-white/[0.015] border-t border-stone-200/70 dark:border-white/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's"
            accentWord="Connect"
            subtitle="Open to software engineering internships, machine learning research collaborations, and full-stack project opportunities."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Direct Clickable Contact Cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-3.5"
            >
              {/* Email Card with Copy Button */}
              <div className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 p-4 sm:p-5 flex items-center justify-between gap-3 shadow-sm hover:border-[#C98A18]/50 dark:hover:border-[#E5A93C]/50 transition-colors">
                <a
                  href={socials.email.href}
                  className="flex items-center gap-3.5 min-w-0 flex-1 group"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C98A18]/12 dark:bg-[#E5A93C]/15 text-[#C98A18] dark:text-[#E5A93C] shrink-0">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                      Email
                    </p>
                    <p className="font-display text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#C98A18] dark:group-hover:text-[#E5A93C] truncate transition-colors">
                      {socials.email.address}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-stone-200 dark:border-white/10 bg-[#FAF9F6] dark:bg-white/5 text-[#44403C] dark:text-[#D6D3CD] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={socials.phone.href}
                className="group rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 p-4 sm:p-5 flex items-center gap-3.5 shadow-sm hover:border-[#C98A18]/50 dark:hover:border-[#E5A93C]/50 transition-colors"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E]/10 dark:bg-[#14B8A6]/15 text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                    Phone
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#C98A18] dark:group-hover:text-[#E5A93C] transition-colors">
                    {socials.phone.display}
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 p-4 sm:p-5 flex items-center gap-3.5 shadow-sm hover:border-[#C98A18]/50 dark:hover:border-[#E5A93C]/50 transition-colors"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C98A18]/12 dark:bg-[#E5A93C]/15 text-[#C98A18] dark:text-[#E5A93C] shrink-0">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                    GitHub
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#C98A18] dark:group-hover:text-[#E5A93C] truncate transition-colors">
                    {socials.github.display}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 p-4 sm:p-5 flex items-center gap-3.5 shadow-sm hover:border-[#C98A18]/50 dark:hover:border-[#E5A93C]/50 transition-colors"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E]/10 dark:bg-[#14B8A6]/15 text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                    LinkedIn
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#C98A18] dark:group-hover:text-[#E5A93C] truncate transition-colors">
                    {socials.linkedin.display}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 p-4 sm:p-5 flex items-center gap-3.5 shadow-sm">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 dark:bg-white/5 text-[#C98A18] dark:text-[#E5A93C] shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                    Location
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {brand.location}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Lightweight Mailto Draft Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6 rounded-2xl border border-stone-200/90 dark:border-white/10 bg-white dark:bg-[#151822]/90 backdrop-blur-sm p-6 sm:p-8 shadow-editorial dark:shadow-editorialDark"
            >
              <h3 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                Send a Quick Message
              </h3>
              <p className="mt-1.5 text-sm text-[#57534E] dark:text-[#A8A29E]">
                Fill in the details below to compose a pre-filled email draft directly to{' '}
                <span className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                  {socials.email.address}
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#0F1117] px-4 py-2.5 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#C98A18] dark:focus:border-[#E5A93C] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#0F1117] px-4 py-2.5 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#C98A18] dark:focus:border-[#E5A93C] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share a bit about the role, research topic, or collaboration..."
                    className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#0F1117] px-4 py-2.5 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#C98A18] dark:focus:border-[#E5A93C] focus:outline-none transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-display font-semibold text-sm bg-[#C98A18] hover:bg-[#b27811] text-white dark:bg-[#E5A93C] dark:hover:bg-[#f0bc58] dark:text-[#0F1117] shadow-amberGlow transition-colors"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                <p className="text-xs text-[#57534E] dark:text-[#A8A29E] text-center">
                  Submitting opens your default mail app with a pre-filled draft—no data is stored on a third-party server.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-stone-200/80 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#0F1117] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <a
              href="#top"
              className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]"
            >
              Sumayya<span className="text-[#C98A18] dark:text-[#E5A93C]">.</span>
            </a>
            <span className="hidden sm:inline text-stone-300 dark:text-white/20" aria-hidden="true">
              |
            </span>
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">{footer.copyright}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs sm:text-sm font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Scroll back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 dark:border-white/10 text-[#57534E] dark:text-[#A8A29E] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
