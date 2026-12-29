import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, Cog, RefreshCw, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface FarmsSpreadProps {
  farms: WikiEntry[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  locale: Locale;
  t: Dictionary;
  onSelectEntry: (entry: WikiEntry) => void;
}

export function FarmsSpread({
  farms,
  loading,
  error,
  onRetry,
  locale,
  t,
  onSelectEntry,
}: FarmsSpreadProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>('');

  useEffect(() => {
    if (farms.length > 0 && !farms.some((f) => f.slug === selectedSlug)) {
      setSelectedSlug(farms[0].slug);
    }
  }, [farms, selectedSlug]);

  const activeFarm = farms.find((f) => f.slug === selectedSlug) ?? farms[0];

  return (
    <section className="relative min-h-[75vh] w-full overflow-x-clip pt-28 pb-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Subtle cropped cog silhouette watermark (zero digits) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -top-10 right-4 z-0 h-56 w-56 text-[#1C232E] sm:h-72 sm:w-72"
        >
          <circle
            cx="110"
            cy="110"
            r="84"
            fill="none"
            stroke="currentColor"
            strokeWidth="22"
            strokeDasharray="20 14"
          />
          <circle cx="110" cy="110" r="46" fill="none" stroke="currentColor" strokeWidth="8" />
        </svg>

        {/* Section Header + Tactile Farm Switcher */}
        <div className="relative z-10 mb-8 flex flex-col gap-6 border-b border-[#2B3544] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[3px] w-6 bg-[#E6B84C]" />
              <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#58B8B0] uppercase">
                {t.farms.sectionKicker}
              </p>
            </div>
            <h1 className="font-display mt-2 text-5xl leading-[0.94] font-black text-[#EFECE4] uppercase sm:text-6xl">
              {t.farms.sectionTitle}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#9AA5B4] sm:text-base">
              {t.farms.sectionLead}
            </p>
          </div>

          {farms.length > 0 && (
            <div role="tablist" aria-label="EZ Starter Farms" className="flex flex-wrap gap-2.5">
              {farms.map((farm) => {
                const isSelected = activeFarm && farm.slug === activeFarm.slug;
                const tabLabel = locale === 'en' ? farm.titleEn : farm.titleTh;
                return (
                  <button
                    key={farm.id}
                    role="tab"
                    aria-selected={Boolean(isSelected)}
                    type="button"
                    onClick={() => setSelectedSlug(farm.slug)}
                    className={`chamfer-plate-sm flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-extrabold tracking-wider uppercase transition-all sm:text-sm ${
                      isSelected
                        ? 'border-[#E6B84C] bg-[#E6B84C] text-[#11151B] shadow-[4px_4px_0_#9C7522]'
                        : 'border-[#2B3544] bg-[#181E27] text-[#EFECE4] hover:border-[#E6B84C]'
                    }`}
                  >
                    <span>{tabLabel}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Single -7deg burnished brass ribbon accent */}
        <div className="relative my-6 overflow-x-clip py-10">
          <div
            className="mx-auto flex w-[112%] -translate-x-[6%] items-center justify-center gap-8 bg-[#E6B84C] py-2.5 text-[#11151B] shadow-[0_8px_24px_rgba(11,14,19,0.65)]"
            style={{ transform: 'rotate(-7deg)' }}
          >
            <span className="font-mono-tech text-xs font-black tracking-[0.26em] uppercase">
              IRON · ANDESITE ALLOY · BRASS
            </span>
            <Cog className="h-4 w-4 shrink-0" />
            <span className="font-display text-2xl font-black tracking-wider uppercase">
              {t.farms.recipeLabel}
            </span>
          </div>
        </div>

        {error ? (
          <div className="chamfer-plate relative z-10 border border-[#F06A6A] bg-[#181E27] p-8 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-[#F06A6A]" />
            <h2 className="font-display mt-3 text-3xl font-black text-[#EFECE4] uppercase">
              {t.states.errorTitle}
            </h2>
            <p className="mt-2 text-sm text-[#9AA5B4]">{t.states.errorDesc}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#E6B84C] px-5 py-2.5 text-xs font-extrabold tracking-widest text-[#11151B] uppercase"
            >
              <RefreshCw className="h-4 w-4" />
              {t.states.retry}
            </button>
          </div>
        ) : loading ? (
          <div className="chamfer-plate relative z-10 h-96 motion-safe:animate-pulse border border-[#2B3544] bg-[#181E27] p-8" />
        ) : !activeFarm ? (
          <div className="chamfer-plate relative z-10 border border-[#2B3544] bg-[#181E27] p-10 text-center">
            <h2 className="font-display text-3xl font-black text-[#EFECE4] uppercase">
              {t.states.emptyTitle}
            </h2>
            <p className="mt-2 text-sm text-[#9AA5B4]">{t.states.emptyDesc}</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFarm.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={springs.posterReveal}
              className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* 60% Left Visual & ELI5 Poster */}
              <div className="chamfer-plate flex flex-col justify-between border border-[#2B3544] bg-[#181E27] p-5 sm:p-7 lg:col-span-7">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono-tech border border-[#5CC47E]/70 bg-[#11151B] px-2.5 py-1 text-[11px] font-bold tracking-widest text-[#5CC47E] uppercase">
                      {t.farms.recipeLabel}
                    </span>
                  </div>

                  <div className="h-56 w-full overflow-hidden border border-[#2B3544] bg-[#11151B] sm:h-72">
                    <ContraptionDiagram
                      visualKey={activeFarm.visualKey}
                      category={activeFarm.category}
                      mediaUrl={activeFarm.mediaUrl}
                      alt={locale === 'en' ? activeFarm.titleEn : activeFarm.titleTh}
                      className="h-full w-full"
                    />
                  </div>

                  <h2 className="font-display mt-5 text-4xl font-black tracking-wide text-[#EFECE4] uppercase sm:text-5xl">
                    {locale === 'en' ? activeFarm.titleEn : activeFarm.titleTh}
                  </h2>
                  <p className="mt-1 text-base font-semibold text-[#5CC47E]">
                    {locale === 'en' ? activeFarm.taglineEn : activeFarm.taglineTh}
                  </p>
                  <p className="mt-4 border-l-2 border-[#E6B84C] pl-4 text-sm text-[#EFECE4]/90 sm:text-base">
                    {locale === 'en' ? activeFarm.eli5En : activeFarm.eli5Th}
                  </p>
                </div>

                {(activeFarm.funFactEn || activeFarm.funFactTh) && (
                  <div className="mt-6 flex items-start gap-3 border border-[#E6B84C]/40 bg-[#11151B] p-4">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#E6B84C]" />
                    <p className="text-xs text-[#EFECE4]/90 sm:text-sm">
                      {locale === 'en'
                        ? (activeFarm.funFactEn ?? activeFarm.funFactTh)
                        : (activeFarm.funFactTh ?? activeFarm.funFactEn)}
                    </p>
                  </div>
                )}
              </div>

              {/* 40% Right Blueprint Ledger & Steps */}
              <div className="chamfer-plate flex flex-col justify-between border border-[#2B3544] bg-[#181E27] p-5 sm:p-7 lg:col-span-5">
                <div>
                  <h3 className="font-mono-tech border-b border-[#2B3544] pb-2 text-xs font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
                    {t.modal.ingredientsHeading}
                  </h3>
                  <ul className="mt-3 divide-y divide-[#2B3544]">
                    {activeFarm.ingredients.map((item, idx) => (
                      <li key={idx} className="flex items-center justify-between py-2 text-sm">
                        <span className="text-[#EFECE4]">
                          {locale === 'en' ? item.nameEn : item.nameTh}
                        </span>
                        <span className="font-mono-tech rounded bg-[#11151B] px-2 py-0.5 text-xs font-bold text-[#5CC47E]">
                          {item.qty}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="font-mono-tech mt-6 border-b border-[#2B3544] pb-2 text-xs font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
                    {t.modal.stepsHeading}
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {activeFarm.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#EFECE4]/90">
                        <span className="font-mono-tech mt-0.5 shrink-0 bg-[#E6B84C] px-2 py-0.5 text-xs font-black text-[#11151B]">
                          {idx + 1}
                        </span>
                        <span>{locale === 'en' ? step.en : step.th}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectEntry(activeFarm)}
                  className="chamfer-plate-sm mt-6 flex w-full cursor-pointer items-center justify-center gap-2 bg-[#E6B84C] px-5 py-3 text-xs font-black tracking-widest text-[#11151B] uppercase shadow-[4px_4px_0_#9C7522] transition-all hover:-translate-y-0.5 hover:bg-[#F5CE6E]"
                >
                  <span>{t.farms.openGuide}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
