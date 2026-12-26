import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { resolveAsset } from '../utils/assets';

export default function PdfModal({ activePdf, onClose }) {
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    if (!activePdf) return undefined;

    previouslyFocusedRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocusedRef.current instanceof HTMLElement) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [activePdf, onClose]);

  const resolvedUrl = activePdf ? resolveAsset(activePdf.url) : '';

  return (
    <AnimatePresence>
      {activePdf && (
        <motion.div
          key="pdf-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F1117]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] flex flex-col rounded-2xl overflow-hidden border border-stone-200 dark:border-white/15 bg-[#FAF9F6] dark:bg-[#141720] shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-stone-200 dark:border-white/10 bg-white dark:bg-[#181C27] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText
                  className="h-5 w-5 text-[#C98A18] dark:text-[#E5A93C] shrink-0"
                  aria-hidden="true"
                />
                <h2
                  id="pdf-modal-title"
                  className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate"
                >
                  {activePdf.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border border-stone-200 dark:border-white/15 bg-[#FAF9F6] dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#C98A18] dark:hover:border-[#E5A93C] hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open / Download PDF</span>
                  <span className="sm:hidden">Open PDF</span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close document preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 dark:border-white/15 bg-[#FAF9F6] dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:bg-stone-200/70 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-stone-100 dark:bg-[#0D1017]">
              <iframe
                src={resolvedUrl}
                title={activePdf.title}
                className="w-full h-full border-0"
              />
            </div>

            {/* Accessible Fallback Footer */}
            <div className="px-4 sm:px-6 py-2.5 border-t border-stone-200 dark:border-white/10 bg-white dark:bg-[#181C27] flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
              <span>Press Esc or click outside the window to close.</span>
              <a
                href={resolvedUrl}
                download
                className="inline-flex items-center gap-1.5 font-semibold text-[#C98A18] dark:text-[#E5A93C] hover:underline"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF directly if preview does not load</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
