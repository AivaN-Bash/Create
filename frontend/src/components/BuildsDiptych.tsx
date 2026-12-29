import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Wrench } from 'lucide-react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface BuildsDiptychProps {
  builds: WikiEntry[];
  locale: Locale;
  t: Dictionary;
  onSelectEntry: (entry: WikiEntry) => void;
}

export function BuildsDiptych({ builds, locale, t, onSelectEntry }: BuildsDiptychProps) {
  if (builds.length === 0) {
    return null;
  }

  return (
    <section
      id="builds"
      className="relative mx-auto w-full max-w-7xl px-4 pt-12 pb-28 sm:px-8 lg:px-10"
    >
      {/* Ghost background watermark */}
      <div
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-2 right-4 z-0 text-[22vw] leading-none font-black text-[#24201B] uppercase select-none lg:text-[180px]"
      >
        BUILDS
      </div>

      {/* Section Header */}
      <div className="relative z-10 mb-12 flex items-start gap-5 border-b border-[#332D26] pb-8">
        <div className="flex flex-col items-center">
          <span className="font-display text-6xl leading-none font-black text-[#D4A14B] sm:text-7xl">
            03
          </span>
          <span aria-hidden="true" className="mt-1 h-[2px] w-12 bg-[#F05A22]" />
        </div>
        <div>
          <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#D4A14B] uppercase">
            {t.builds.sectionKicker}
          </p>
          <h2 className="font-display mt-1 text-5xl leading-[0.92] font-black text-[#F3EBDC] uppercase sm:text-6xl">
            {t.builds.sectionTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#AEA391] sm:text-base">
            {t.builds.sectionLead}
          </p>
        </div>
      </div>

      {/* Offset Asymmetric 58 / 42 Diptych (7 cols elevated vs 5 cols offset +48px) */}
      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {builds.map((build, idx) => {
          const isPrimary = idx % 2 === 0;
          const title = locale === 'en' ? build.titleEn : build.titleTh;
          const tagline = locale === 'en' ? build.taglineEn : build.taglineTh;
          const eli5 = locale === 'en' ? build.eli5En : build.eli5Th;

          return (
            <motion.article
              key={build.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={springs.posterReveal}
              className={
                isPrimary
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5 lg:mt-12'
              }
            >
              <div className="chamfer-plate group flex flex-col overflow-hidden border border-[#332D26] bg-[#1E1B18] transition-all duration-150 hover:border-[#F05A22] hover:shadow-[4px_4px_0_#F05A22]">
                {/* Blueprint Visual Bay */}
                <div className="relative h-60 w-full overflow-hidden border-b border-[#332D26] bg-[#141210] sm:h-72">
                  <div className="h-full w-full transition-transform duration-200 group-hover:scale-105">
                    <ContraptionDiagram
                      visualKey={build.visualKey}
                      category={build.category}
                      mediaUrl={build.mediaUrl}
                      alt={title}
                      className="h-full w-full"
                    />
                  </div>
                  <span className="font-mono-tech absolute top-4 left-4 inline-flex items-center gap-1.5 border border-[#D4A14B]/70 bg-[#141210]/95 px-2.5 py-1 text-[11px] font-bold tracking-widest text-[#D4A14B] uppercase">
                    {isPrimary ? <Compass className="h-3.5 w-3.5 text-[#F05A22]" /> : <Wrench className="h-3.5 w-3.5 text-[#D4A14B]" />}
                    {t.builds.blueprintLabel} 0{idx + 1}
                  </span>
                </div>

                {/* Dossier Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-display text-4xl font-black tracking-wide text-[#F3EBDC] uppercase sm:text-5xl">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#F05A22] sm:text-base">
                      {tagline}
                    </p>
                    <p className="mt-4 border-l-2 border-[#D4A14B] pl-4 text-sm text-[#F3EBDC]/90 sm:text-base">
                      {eli5}
                    </p>

                    {/* Compact Manifest Chips */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {build.ingredients.slice(0, 4).map((part, pIdx) => (
                        <span
                          key={pIdx}
                          className="font-mono-tech border border-[#332D26] bg-[#141210] px-2.5 py-1 text-[11px] text-[#AEA391]"
                        >
                          <strong className="text-[#D4A14B]">{part.qty}</strong>{' '}
                          {locale === 'en' ? part.nameEn : part.nameTh}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectEntry(build)}
                    className="chamfer-plate-sm mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#F3EBDC] bg-[#F3EBDC] px-5 py-3 text-xs font-black tracking-widest text-[#141210] uppercase shadow-[4px_4px_0_#F05A22] transition-transform hover:-translate-y-0.5"
                  >
                    <span>{t.builds.openBlueprint}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
