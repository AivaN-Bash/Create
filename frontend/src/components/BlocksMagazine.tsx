import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, RefreshCw, Search, X } from 'lucide-react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { EntryCategory, Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface BlocksMagazineProps {
  entries: WikiEntry[];
  locale: Locale;
  t: Dictionary;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  activeCategory: EntryCategory | 'ALL';
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: EntryCategory | 'ALL') => void;
  onRetry: () => void;
  onSelectEntry: (entry: WikiEntry) => void;
}

const BLOCK_CATEGORIES: Array<EntryCategory | 'ALL'> = [
  'ALL',
  'FLIGHT',
  'PHYSICS',
  'SENSORS',
  'OFFROAD',
];

const CATEGORY_BADGE_STYLE: Record<string, string> = {
  FLIGHT: 'border-[#58B8B0]/70 text-[#58B8B0]',
  PHYSICS: 'border-[#E6B84C]/70 text-[#E6B84C]',
  SENSORS: 'border-[#58B8B0]/70 text-[#58B8B0]',
  OFFROAD: 'border-[#E6B84C]/70 text-[#E6B84C]',
};

export function BlocksMagazine({
  entries,
  locale,
  t,
  loading,
  error,
  searchQuery,
  activeCategory,
  onSearchChange,
  onCategoryChange,
  onRetry,
  onSelectEntry,
}: BlocksMagazineProps) {
  const showEditorialLead = !searchQuery.trim() && activeCategory === 'ALL' && entries.length >= 3;

  return (
    <section className="relative mx-auto min-h-[75vh] w-full max-w-7xl px-4 pt-28 pb-24 sm:px-8 lg:px-10">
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
      <div className="relative z-10 mb-10 border-b border-[#2B3544] pb-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-[3px] w-6 bg-[#E6B84C]" />
          <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#58B8B0] uppercase">
            {t.blocks.sectionKicker}
          </p>
        </div>
        <h1 className="font-display mt-2 text-5xl leading-[0.94] font-black tracking-tight text-[#EFECE4] uppercase sm:text-6xl">
          {t.blocks.sectionTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#9AA5B4] sm:text-base">
          {t.blocks.sectionLead}
        </p>
      </div>

      {/* Sticky 240px Left Rail + 12-Col Asymmetric Magazine Grid */}
      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[240px]">
          <div className="chamfer-plate border border-[#2B3544] bg-[#181E27] p-4">
            <label htmlFor="block-search" className="sr-only">
              {t.blocks.searchPlaceholder}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#E6B84C]" />
              <input
                id="block-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.blocks.searchPlaceholder}
                className="w-full border border-[#2B3544] bg-[#11151B] py-2.5 pr-8 pl-9 text-sm text-[#EFECE4] placeholder-[#9AA5B4]/70 transition-colors focus:border-[#E6B84C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 text-[#9AA5B4] hover:text-[#EFECE4]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Block Categories"
              className="mt-4 flex flex-wrap gap-2 lg:flex-col"
            >
              {BLOCK_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                const label = cat === 'ALL' ? t.blocks.allCategories : t.categories[cat];
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={`flex cursor-pointer items-center justify-between border px-3 py-2 text-left text-xs font-extrabold tracking-wider uppercase transition-all ${
                      isActive
                        ? 'border-[#E6B84C] bg-[#E6B84C] text-[#11151B] shadow-[4px_4px_0_#9C7522]'
                        : 'border-[#2B3544] bg-[#11151B] text-[#EFECE4] hover:border-[#E6B84C] hover:text-[#E6B84C]'
                    }`}
                  >
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {(searchQuery || activeCategory !== 'ALL') && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onCategoryChange('ALL');
                }}
                className="font-mono-tech mt-4 w-full cursor-pointer border border-[#58B8B0]/60 py-2 text-[11px] font-bold tracking-widest text-[#58B8B0] uppercase transition-colors hover:bg-[#58B8B0] hover:text-[#11151B]"
              >
                {t.blocks.clearFilters}
              </button>
            )}
          </div>
        </aside>

        {/* Right Catalog Stage */}
        <div className="min-w-0 flex-1">
          {error ? (
            <div className="chamfer-plate border border-[#F06A6A] bg-[#181E27] p-8 text-center">
              <AlertTriangle className="mx-auto h-10 w-10 text-[#F06A6A]" />
              <h2 className="font-display mt-3 text-3xl font-black text-[#EFECE4] uppercase">
                {t.states.errorTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#9AA5B4]">
                {t.states.errorDesc} ({error})
              </p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#E6B84C] px-5 py-2.5 text-xs font-extrabold tracking-widest text-[#11151B] uppercase shadow-[4px_4px_0_#9C7522] hover:bg-[#F5CE6E]"
              >
                <RefreshCw className="h-4 w-4" />
                {t.states.retry}
              </button>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="chamfer-plate h-72 motion-safe:animate-pulse border border-[#2B3544] bg-[#181E27] p-5"
                >
                  <div className="h-36 w-full bg-[#11151B]" />
                  <div className="mt-4 h-5 w-2/3 bg-[#202834]" />
                  <div className="mt-2 h-4 w-full bg-[#202834]" />
                </div>
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="chamfer-plate border border-[#2B3544] bg-[#181E27] p-12 text-center">
              <h2 className="font-display text-4xl font-black text-[#EFECE4] uppercase">
                {t.states.emptyTitle}
              </h2>
              <p className="mt-2 text-sm text-[#9AA5B4]">{t.states.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onCategoryChange('ALL');
                }}
                className="mt-5 cursor-pointer bg-[#E6B84C] px-5 py-2.5 text-xs font-extrabold tracking-widest text-[#11151B] uppercase shadow-[4px_4px_0_#9C7522] hover:bg-[#F5CE6E]"
              >
                {t.blocks.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {entries.map((entry, idx) => {
                const isLead = showEditorialLead && idx === 0;
                const isSideStack = showEditorialLead && (idx === 1 || idx === 2);

                const colClass = isLead
                  ? 'md:col-span-12 lg:col-span-7 lg:row-span-2'
                  : isSideStack
                    ? 'md:col-span-6 lg:col-span-5'
                    : 'md:col-span-6 lg:col-span-4';

                const title = locale === 'en' ? entry.titleEn : entry.titleTh;
                const tagline = locale === 'en' ? entry.taglineEn : entry.taglineTh;
                const eli5 = locale === 'en' ? entry.eli5En : entry.eli5Th;

                return (
                  <motion.article
                    key={entry.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={springs.posterReveal}
                    className={`catalog-plate ${colClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectEntry(entry)}
                      className="chamfer-plate group relative flex h-full w-full cursor-pointer flex-col overflow-hidden border border-[#2B3544] bg-[#181E27] text-left transition-all duration-150 hover:-translate-y-1 hover:border-[#E6B84C] hover:shadow-[4px_4px_0_#E6B84C] focus-visible:-translate-y-1 focus-visible:border-[#E6B84C]"
                    >
                      {/* Subtle cropped cog silhouette behind card content */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 120 120"
                        className="pointer-events-none absolute -right-7 -bottom-7 z-[1] h-28 w-28 text-[#1C232E]"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="42"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="12"
                          strokeDasharray="12 10"
                        />
                      </svg>

                      {/* Visual Stage */}
                      <div
                        className={`relative z-10 w-full overflow-hidden border-b border-[#2B3544] bg-[#11151B] ${
                          isLead ? 'h-56 sm:h-72' : isSideStack ? 'h-36' : 'h-40'
                        }`}
                      >
                        <div className="h-full w-full transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2">
                          <ContraptionDiagram
                            visualKey={entry.visualKey}
                            category={entry.category}
                            mediaUrl={entry.mediaUrl}
                            alt={title}
                            animate={false}
                            className="h-full w-full"
                          />
                        </div>

                        <span
                          className={`font-mono-tech absolute bottom-3 left-3 border bg-[#11151B]/95 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                            CATEGORY_BADGE_STYLE[entry.category] ?? 'border-[#58B8B0] text-[#58B8B0]'
                          }`}
                        >
                          {t.categories[entry.category]}
                        </span>

                        <span
                          aria-hidden="true"
                          className="font-mono-tech absolute right-3 bottom-3 inline-flex -rotate-[7deg] items-center gap-1 bg-[#E6B84C] px-2.5 py-1 text-[10px] font-black tracking-widest text-[#11151B] uppercase opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          {t.blocks.inspectCta}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>

                      {/* Editorial Body */}
                      <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div>
                          <h2
                            className={`font-display leading-tight font-black tracking-wide text-[#EFECE4] uppercase transition-colors group-hover:text-[#E6B84C] ${
                              isLead ? 'text-3xl sm:text-4xl' : 'text-2xl'
                            }`}
                          >
                            {title}
                          </h2>
                          <p className="mt-1.5 text-sm font-medium text-[#9AA5B4]">{tagline}</p>
                          {isLead && (
                            <p className="mt-4 border-l-2 border-[#E6B84C] pl-3 text-sm text-[#EFECE4]/90">
                              {eli5}
                            </p>
                          )}
                        </div>

                        <div className="font-mono-tech mt-4 flex items-center justify-end border-t border-[#2B3544] pt-3 text-[11px]">
                          <span className="inline-flex items-center gap-1 font-bold text-[#E6B84C] group-hover:text-[#F5CE6E]">
                            {t.blocks.inspectCta}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
