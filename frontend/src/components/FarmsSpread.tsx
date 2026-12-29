import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Cog, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface FarmsSpreadProps {
  farms: WikiEntry[];
  locale: Locale;
  t: Dictionary;
  onSelectEntry: (entry: WikiEntry) => void;
}

export function FarmsSpread({ farms, locale, t, onSelectEntry }: FarmsSpreadProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>('');

  useEffect(() => {
    if (farms.length > 0 && !farms.some((f) => f.slug === selectedSlug)) {
      setSelectedSlug(farms[0].slug);
    }
  }, [farms, selectedSlug]);

  if (farms.length === 0) {
    return null;
  }

  const activeFarm = farms.find((f) => f.slug === selectedSlug) ?? farms[0];
  const title = locale === 'en' ? activeFarm.titleEn : activeFarm.titleTh;
  const tagline = locale === 'en' ? activeFarm.taglineEn : activeFarm.taglineTh;
  const eli5 = locale === 'en' ? activeFarm.eli5En : activeFarm.eli5Th;
  const funFact = locale === 'en' ? activeFarm.funFactEn : activeFarm.funFactTh;

  return (
    <section id="farms" className="relative w-full overflow-x-clip pt-12 pb-24">
      {/* Single -7deg vermilion architectural divider band */}
      <div className="relative my-8 overflow-x-clip py-14">
        <div
          className="mx-auto flex w-[112%] -translate-x-[6%] items-center justify-center gap-8 bg-[#F05A22] py-3 text-[#141210] shadow-[0_8px_24px_rgba(13,11,10,0.6)]"
          style={{ transform: 'rotate(-7deg)' }}
        >
          <span className="font-mono-tech text-xs font-black tracking-[0.26em] uppercase">
            IRON · ANDESITE ALLOY · BRASS
          </span>
          <Cog className="h-4 w-4 shrink-0" />
          <span className="font-display text-2xl font-black tracking-wider uppercase">
            {t.farms.sectionTitle}
          </span>
          <Cog className="hidden h-4 w-4 shrink-0 sm:inline" />
          <span className="font-mono-tech hidden text-xs font-black tracking-[0.26em] uppercase sm:inline">
            {t.farms.recipeLabel}
          </span>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Ghost background watermark */}
        <div
          aria-hidden="true"
          className="font-display pointer-events-none absolute -top-6 right-4 z-0 text-[20vw] leading-none font-black text-[#24201B] uppercase select-none lg:text-[172px]"
        >
          EZ FARMS
        </div>

        {/* Section Header + Tactile Farm Switcher */}
        <div className="relative z-10 mb-8 flex flex-col gap-6 border-b border-[#332D26] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-5">
            <div className="flex flex-col items-center">
              <span className="font-display text-6xl leading-none font-black text-[#5EB86E] sm:text-7xl">
                02
              </span>
              <span aria-hidden="true" className="mt-1 h-[2px] w-12 bg-[#D4A14B]" />
            </div>
            <div>
              <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#D4A14B] uppercase">
                {t.farms.sectionKicker}
              </p>
              <h2 className="font-display mt-1 text-5xl leading-[0.92] font-black text-[#F3EBDC] uppercase sm:text-6xl">
                {t.farms.sectionTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#AEA391] sm:text-base">
                {t.farms.sectionLead}
              </p>
            </div>
          </div>

          {/* Atlus High-Contrast Farm Tabs */}
          <div role="tablist" aria-label="EZ Starter Farms" className="flex flex-wrap gap-2.5">
            {farms.map((farm, i) => {
              const isSelected = farm.slug === activeFarm.slug;
              const tabLabel = locale === 'en' ? farm.titleEn : farm.titleTh;
              return (
                <button
                  key={farm.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedSlug(farm.slug)}
                  className={`chamfer-plate-sm flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-extrabold tracking-wider uppercase transition-all sm:text-sm ${
                    isSelected
                      ? 'border-[#F3EBDC] bg-[#F3EBDC] text-[#141210] shadow-[4px_4px_0_#5EB86E]'
                      : 'border-[#332D26] bg-[#1E1B18] text-[#F3EBDC] hover:border-[#5EB86E]'
                  }`}
                >
                  <span className="font-mono-tech text-[11px] text-[#5EB86E]">
                    0{i + 1}
                  </span>
                  <span>{tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 60 / 40 Editorial Poster Spread */}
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
            <div className="chamfer-plate flex flex-col justify-between border border-[#332D26] bg-[#1E1B18] p-5 sm:p-7 lg:col-span-7">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tech border border-[#5EB86E]/70 bg-[#141210] px-2.5 py-1 text-[11px] font-bold tracking-widest text-[#5EB86E] uppercase">
                    {t.farms.recipeLabel}
                  </span>
                  <span className="font-mono-tech text-xs text-[#D4A14B]">
                    PLATE #{String(activeFarm.sortOrder).padStart(2, '0')}
                  </span>
                </div>

                <div className="h-56 w-full overflow-hidden border border-[#332D26] bg-[#141210] sm:h-72">
                  <ContraptionDiagram
                    visualKey={activeFarm.visualKey}
                    category={activeFarm.category}
                    mediaUrl={activeFarm.mediaUrl}
                    alt={title}
                    className="h-full w-full"
                  />
                </div>

                <h3 className="font-display mt-5 text-4xl font-black tracking-wide text-[#F3EBDC] uppercase sm:text-5xl">
                  {title}
                </h3>
                <p className="mt-1 text-base font-semibold text-[#5EB86E]">{tagline}</p>
                <p className="mt-4 border-l-2 border-[#F05A22] pl-4 text-sm text-[#F3EBDC]/90 sm:text-base">
                  {eli5}
                </p>
              </div>

              {funFact && (
                <div className="mt-6 flex items-start gap-3 border border-[#D4A14B]/40 bg-[#141210] p-4">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A14B]" />
                  <p className="text-xs text-[#F3EBDC]/90 sm:text-sm">{funFact}</p>
                </div>
              )}
            </div>

            {/* 40% Right Blueprint Ledger & Steps */}
            <div className="chamfer-plate flex flex-col justify-between border border-[#332D26] bg-[#1E1B18] p-5 sm:p-7 lg:col-span-5">
              <div>
                <h4 className="font-mono-tech border-b border-[#332D26] pb-2 text-xs font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                  {t.modal.ingredientsHeading}
                </h4>
                <ul className="mt-3 divide-y divide-[#332D26]">
                  {activeFarm.ingredients.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between py-2 text-sm"
                    >
                      <span className="text-[#F3EBDC]">
                        {locale === 'en' ? item.nameEn : item.nameTh}
                      </span>
                      <span className="font-mono-tech rounded bg-[#141210] px-2 py-0.5 text-xs font-bold text-[#5EB86E]">
                        {item.qty}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="font-mono-tech mt-6 border-b border-[#332D26] pb-2 text-xs font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                  {t.modal.stepsHeading}
                </h4>
                <ol className="mt-3 space-y-3">
                  {activeFarm.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#F3EBDC]/90">
                      <span className="font-mono-tech mt-0.5 shrink-0 bg-[#5EB86E] px-1.5 py-0.5 text-[11px] font-black text-[#141210]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{locale === 'en' ? step.en : step.th}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <button
                type="button"
                onClick={() => onSelectEntry(activeFarm)}
                className="chamfer-plate-sm mt-6 flex w-full cursor-pointer items-center justify-center gap-2 bg-[#F05A22] px-5 py-3 text-xs font-black tracking-widest text-[#141210] uppercase shadow-[4px_4px_0_#F3EBDC] transition-transform hover:-translate-y-0.5"
              >
                <span>{t.farms.openGuide}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
