import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, Compass, RefreshCw, Wrench } from 'lucide-react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface BuildsDiptychProps {
  builds: WikiEntry[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  locale: Locale;
  t: Dictionary;
  onSelectEntry: (entry: WikiEntry) => void;
}

export function BuildsDiptych({
  builds,
  loading,
  error,
  onRetry,
  locale,
  t,
  onSelectEntry,
}: BuildsDiptychProps) {
  return (
    <section className="relative mx-auto min-h-[75vh] w-full max-w-7xl px-4 pt-28 pb-28 sm:px-8 lg:px-10">
      {/* Subtle cropped cog silhouette watermark (zero digits) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute top-14 right-4 z-0 h-56 w-56 text-[#1C232E] sm:h-72 sm:w-72"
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

      {/* Section Header */}
      <div className="relative z-10 mb-12 border-b border-[#2B3544] pb-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-[3px] w-6 bg-[#E6B84C]" />
          <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#58B8B0] uppercase">
            {t.builds.sectionKicker}
          </p>
        </div>
        <h1 className="font-display mt-2 text-5xl leading-[0.94] font-black text-[#EFECE4] uppercase sm:text-6xl">
          {t.builds.sectionTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#9AA5B4] sm:text-base">
          {t.builds.sectionLead}
        </p>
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
        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="chamfer-plate h-96 motion-safe:animate-pulse border border-[#2B3544] bg-[#181E27] lg:col-span-7" />
          <div className="chamfer-plate h-96 motion-safe:animate-pulse border border-[#2B3544] bg-[#181E27] lg:col-span-5 lg:mt-12" />
        </div>
      ) : (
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
                className={isPrimary ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-12'}
              >
                <div className="chamfer-plate group relative flex flex-col overflow-hidden border border-[#2B3544] bg-[#181E27] transition-all duration-150 hover:border-[#E6B84C] hover:shadow-[4px_4px_0_#E6B84C]">
                  {/* Subtle cropped cog silhouette */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 140"
                    className="pointer-events-none absolute -right-8 -bottom-8 z-[1] h-32 w-32 text-[#1C232E]"
                  >
                    <circle
                      cx="70"
                      cy="70"
                      r="50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="14"
                      strokeDasharray="14 10"
                    />
                  </svg>

                  {/* Blueprint Visual Bay */}
                  <div className="relative z-10 h-60 w-full overflow-hidden border-b border-[#2B3544] bg-[#11151B] sm:h-72">
                    <div className="h-full w-full transition-transform duration-200 group-hover:scale-105">
                      <ContraptionDiagram
                        visualKey={build.visualKey}
                        category={build.category}
                        mediaUrl={build.mediaUrl}
                        alt={title}
                        className="h-full w-full"
                      />
                    </div>
                    <span className="font-mono-tech absolute top-4 left-4 inline-flex items-center gap-1.5 border border-[#58B8B0]/70 bg-[#11151B]/95 px-2.5 py-1 text-[11px] font-bold tracking-widest text-[#58B8B0] uppercase">
                      {isPrimary ? (
                        <Compass className="h-3.5 w-3.5 text-[#E6B84C]" />
                      ) : (
                        <Wrench className="h-3.5 w-3.5 text-[#E6B84C]" />
                      )}
                      {t.builds.blueprintLabel}
                    </span>
                  </div>

                  {/* Dossier Content */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h2 className="font-display text-4xl font-black tracking-wide text-[#EFECE4] uppercase sm:text-5xl">
                        {title}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#58B8B0] sm:text-base">
                        {tagline}
                      </p>
                      <p className="mt-4 border-l-2 border-[#E6B84C] pl-4 text-sm text-[#EFECE4]/90 sm:text-base">
                        {eli5}
                      </p>

                      {/* Compact Manifest Chips */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {build.ingredients.slice(0, 4).map((part, pIdx) => (
                          <span
                            key={pIdx}
                            className="font-mono-tech border border-[#2B3544] bg-[#11151B] px-2.5 py-1 text-[11px] text-[#9AA5B4]"
                          >
                            <strong className="text-[#E6B84C]">{part.qty}</strong>{' '}
                            {locale === 'en' ? part.nameEn : part.nameTh}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectEntry(build)}
                      className="chamfer-plate-sm mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#E6B84C] px-5 py-3 text-xs font-black tracking-widest text-[#11151B] uppercase shadow-[4px_4px_0_#9C7522] transition-all hover:-translate-y-0.5 hover:bg-[#F5CE6E]"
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
      )}
    </section>
  );
}
