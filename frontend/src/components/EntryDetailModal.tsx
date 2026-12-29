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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E13]/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={springs.modalSheet}
            onClick={(e) => e.stopPropagation()}
            className="chamfer-plate relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden border border-[#E6B84C]/60 bg-[#181E27] shadow-[0_24px_64px_rgba(0,0,0,0.85)] lg:grid-cols-12"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#2B3544] bg-[#11151B] text-[#EFECE4] transition-colors hover:border-[#E6B84C] hover:bg-[#E6B84C] hover:text-[#11151B]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left 45% (5 cols): Locked Visual Bay + Pro Tip */}
            <div className="flex flex-col justify-between border-b border-[#2B3544] bg-[#11151B] p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-mono-tech border border-[#58B8B0] px-2 py-0.5 text-[11px] font-bold text-[#58B8B0] uppercase">
                    {t.categories[entry.category]}
                  </span>
                </div>

                <div className="aspect-[4/3] w-full overflow-hidden border border-[#2B3544] bg-[#181E27]">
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
                <div className="mt-5 border border-[#E6B84C]/50 bg-[#181E27] p-4">
                  <p className="font-mono-tech flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-[#E6B84C] uppercase">
                    <Lightbulb className="h-3.5 w-3.5 text-[#58B8B0]" />
                    {t.modal.funFactHeading}
                  </p>
                  <p className="mt-2 text-sm text-[#EFECE4]/90">
                    {locale === 'en'
                      ? (entry.funFactEn ?? entry.funFactTh)
                      : (entry.funFactTh ?? entry.funFactEn)}
                  </p>
                </div>
              )}
            </div>

            {/* Right 55% (7 cols): Scrollable Dossier */}
            <div className="max-h-[55vh] overflow-y-auto p-5 sm:p-7 lg:col-span-7 lg:max-h-[88vh]">
              <p className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
                {t.types[entry.type]}
              </p>
              <h2
                id="modal-entry-title"
                className="font-display mt-1 pr-10 text-4xl leading-none font-black text-[#EFECE4] uppercase sm:text-5xl"
              >
                {locale === 'en' ? entry.titleEn : entry.titleTh}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#E6B84C] sm:text-base">
                {locale === 'en' ? entry.taglineEn : entry.taglineTh}
              </p>

              <div className="mt-6">
                <h3 className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
                  {t.modal.eli5Heading}
                </h3>
                <p className="mt-2.5 border-l-2 border-[#E6B84C] pl-4 text-sm text-[#EFECE4] sm:text-base">
                  {locale === 'en' ? entry.eli5En : entry.eli5Th}
                </p>
              </div>

              {entry.ingredients.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono-tech flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
                    <Package className="h-3.5 w-3.5" />
                    {t.modal.ingredientsHeading}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {entry.ingredients.map((part, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between border border-[#2B3544] bg-[#11151B] px-3 py-2 text-sm"
                      >
                        <span className="text-[#EFECE4]">
                          {locale === 'en' ? part.nameEn : part.nameTh}
                        </span>
                        <span className="font-mono-tech ml-2 font-bold text-[#E6B84C]">
                          {part.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {entry.steps.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
                    {t.modal.stepsHeading}
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {entry.steps.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 border border-[#2B3544] bg-[#11151B] p-3.5 text-sm text-[#EFECE4]/95"
                      >
                        <span className="font-mono-tech shrink-0 bg-[#E6B84C] px-2 py-0.5 text-xs font-black text-[#11151B]">
                          {t.modal.stepPrefix} {idx + 1}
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
