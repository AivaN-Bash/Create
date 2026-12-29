import { AnimatePresence, motion } from 'framer-motion';
import { Lightbulb, Package, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface EntryDetailModalProps {
  entry: WikiEntry | null;
  locale: Locale;
  t: Dictionary;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function EntryDetailModal({
  entry,
  locale,
  t,
  onClose,
}: EntryDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!entry) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [entry, onClose]);

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-entry-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={springs.snappy}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0B0A]/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={springs.modalSheet}
            onClick={(e) => e.stopPropagation()}
            className="chamfer-plate relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden border border-[#D4A14B]/60 bg-[#1E1B18] shadow-[0_24px_64px_rgba(0,0,0,0.85)] lg:grid-cols-12"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#332D26] bg-[#141210] text-[#F3EBDC] transition-colors hover:border-[#F05A22] hover:bg-[#F05A22] hover:text-[#141210]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left 45% (5 cols): Locked Visual Bay + Pro Tip */}
            <div className="flex flex-col justify-between border-b border-[#332D26] bg-[#141210] p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-mono-tech border border-[#F05A22] px-2 py-0.5 text-[11px] font-bold text-[#F05A22] uppercase">
                    {t.categories[entry.category]}
                  </span>
                  <span className="font-mono-tech text-xs text-[#D4A14B]">
                    PLATE #{String(entry.sortOrder).padStart(2, '0')}
                  </span>
                </div>

                <div className="aspect-[4/3] w-full overflow-hidden border border-[#332D26] bg-[#1E1B18]">
                  <ContraptionDiagram
                    visualKey={entry.visualKey}
                    category={entry.category}
                    mediaUrl={entry.mediaUrl}
                    alt={locale === 'en' ? entry.titleEn : entry.titleTh}
                    className="h-full w-full"
                  />
                </div>
              </div>

              {(entry.funFactEn || entry.funFactTh) && (
                <div className="mt-5 border border-[#D4A14B]/50 bg-[#1E1B18] p-4">
                  <p className="font-mono-tech flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-[#D4A14B] uppercase">
                    <Lightbulb className="h-3.5 w-3.5 text-[#F05A22]" />
                    {t.modal.funFactHeading}
                  </p>
                  <p className="mt-2 text-sm text-[#F3EBDC]/90">
                    {locale === 'en'
                      ? (entry.funFactEn ?? entry.funFactTh)
                      : (entry.funFactTh ?? entry.funFactEn)}
                  </p>
                </div>
              )}
            </div>

            {/* Right 55% (7 cols): Scrollable Dossier */}
            <div className="max-h-[55vh] overflow-y-auto p-5 sm:p-7 lg:col-span-7 lg:max-h-[88vh]">
              <p className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                {t.types[entry.type]} // {entry.slug}
              </p>
              <h2
                id="modal-entry-title"
                className="font-display mt-1 pr-10 text-4xl leading-none font-black text-[#F3EBDC] uppercase sm:text-5xl"
              >
                {locale === 'en' ? entry.titleEn : entry.titleTh}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#F05A22] sm:text-base">
                {locale === 'en' ? entry.taglineEn : entry.taglineTh}
              </p>

              <div className="mt-6">
                <h3 className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                  {t.modal.eli5Heading}
                </h3>
                <p className="mt-2.5 border-l-2 border-[#F05A22] pl-4 text-sm text-[#F3EBDC] sm:text-base">
                  {locale === 'en' ? entry.eli5En : entry.eli5Th}
                </p>
              </div>

              {entry.ingredients.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono-tech flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                    <Package className="h-3.5 w-3.5" />
                    {t.modal.ingredientsHeading}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {entry.ingredients.map((part, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between border border-[#332D26] bg-[#141210] px-3 py-2 text-sm"
                      >
                        <span className="text-[#F3EBDC]">
                          {locale === 'en' ? part.nameEn : part.nameTh}
                        </span>
                        <span className="font-mono-tech ml-2 font-bold text-[#D4A14B]">
                          {part.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {entry.steps.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                    {t.modal.stepsHeading}
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {entry.steps.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 border border-[#332D26] bg-[#141210] p-3.5 text-sm text-[#F3EBDC]/95"
                      >
                        <span className="font-mono-tech shrink-0 bg-[#F05A22] px-2 py-0.5 text-xs font-black text-[#141210]">
                          {t.modal.stepPrefix} {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{locale === 'en' ? step.en : step.th}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
