import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, RefreshCw, Search, X } from 'lucide-react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { EntryCategory, Locale, WikiEntry } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface BlocksMagazineProps {
  entries: WikiEntry[];
  allBlocksCount: number;
  categoryCounts: Record<string, number>;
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
  FLIGHT: 'border-[#F05A22]/70 text-[#F05A22]',
  PHYSICS: 'border-[#D4A14B]/70 text-[#D4A14B]',
  SENSORS: 'border-[#4DA6C9]/70 text-[#4DA6C9]',
  OFFROAD: 'border-[#E59A38]/70 text-[#E59A38]',
};

export function BlocksMagazine({
  entries,
  allBlocksCount,
  categoryCounts,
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
    <section
      id="blocks"
      className="relative mx-auto w-full max-w-7xl px-4 pt-20 pb-24 sm:px-8 lg:px-10"
    >
      {/* Ghost background watermark */}
      <div
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-6 right-4 z-0 text-[22vw] leading-none font-black text-[#24201B] uppercase select-none lg:text-[180px]"
      >
        35 BLOCKS
      </div>

      {/* Section Header */}
      <div className="relative z-10 mb-10 flex flex-col gap-4 border-b border-[#332D26] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="flex items-start gap-5">
          <div className="flex flex-col items-center">
            <span className="font-display text-6xl leading-none font-black text-[#F05A22] sm:text-7xl">
              01
            </span>
            <span aria-hidden="true" className="mt-1 h-[2px] w-12 bg-[#D4A14B]" />
          </div>
          <div>
            <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#D4A14B] uppercase">
              {t.blocks.sectionKicker}
            </p>
            <h2 className="font-display mt-1 text-5xl leading-[0.92] font-black tracking-tight text-[#F3EBDC] uppercase sm:text-6xl">
              {t.blocks.sectionTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#AEA391] sm:text-base">
              {t.blocks.sectionLead}
            </p>
          </div>
        </div>

        <p className="font-mono-tech text-xs font-bold tracking-wider text-[#D4A14B]">
          {t.blocks.showingCount(entries.length, allBlocksCount)}
        </p>
      </div>

      {/* Sticky 240px Left Rail + 12-Col Asymmetric Magazine Grid */}
      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[240px]">
          <div className="chamfer-plate border border-[#332D26] bg-[#1E1B18] p-4">
            {/* Search Input */}
            <label htmlFor="block-search" className="sr-only">
              {t.blocks.searchPlaceholder}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#D4A14B]" />
              <input
                id="block-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.blocks.searchPlaceholder}
                className="w-full border border-[#332D26] bg-[#141210] py-2.5 pr-8 pl-9 text-sm text-[#F3EBDC] placeholder-[#AEA391]/70 transition-colors focus:border-[#F05A22]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 text-[#AEA391] hover:text-[#F3EBDC]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Atlus High-Contrast Category Pills */}
            <div
              role="tablist"
              aria-label="Block Categories"
              className="mt-4 flex flex-wrap gap-2 lg:flex-col"
            >
              {BLOCK_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                const count = cat === 'ALL' ? allBlocksCount : (categoryCounts[cat] ?? 0);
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
                        ? 'border-[#F3EBDC] bg-[#F3EBDC] text-[#141210] shadow-[4px_4px_0_#F05A22]'
                        : 'border-[#332D26] bg-[#141210] text-[#F3EBDC] hover:border-[#D4A14B] hover:text-[#D4A14B]'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`font-mono-tech ml-2 text-[11px] ${
                        isActive ? 'text-[#F05A22]' : 'text-[#AEA391]'
                      }`}
                    >
                      {String(count).padStart(2, '0')}
                    </span>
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
                className="font-mono-tech mt-4 w-full cursor-pointer border border-[#D4A14B]/50 py-2 text-[11px] font-bold tracking-widest text-[#D4A14B] uppercase transition-colors hover:bg-[#D4A14B] hover:text-[#141210]"
              >
                {t.blocks.clearFilters}
              </button>
            )}
          </div>
        </aside>

        {/* Right Catalog Stage */}
        <div className="min-w-0 flex-1">
          {error ? (
            <div className="chamfer-plate border border-[#E03A3A] bg-[#1E1B18] p-8 text-center">
              <AlertTriangle className="mx-auto h-10 w-10 text-[#E03A3A]" />
              <h3 className="font-display mt-3 text-3xl font-black text-[#F3EBDC] uppercase">
                {t.states.errorTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#AEA391]">
                {t.states.errorDesc} ({error})
              </p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#F05A22] px-5 py-2.5 text-xs font-extrabold tracking-widest text-[#141210] uppercase shadow-[4px_4px_0_#F3EBDC]"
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
                  className="chamfer-plate h-72 motion-safe:animate-pulse border border-[#332D26] bg-[#1E1B18] p-5"
                >
                  <div className="h-36 w-full bg-[#141210]" />
                  <div className="mt-4 h-5 w-2/3 bg-[#24201B]" />
                  <div className="mt-2 h-4 w-full bg-[#24201B]" />
                </div>
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="chamfer-plate border border-[#332D26] bg-[#1E1B18] p-12 text-center">
              <h3 className="font-display text-4xl font-black text-[#F3EBDC] uppercase">
                {t.states.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#AEA391]">{t.states.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onCategoryChange('ALL');
                }}
                className="mt-5 cursor-pointer bg-[#F05A22] px-5 py-2.5 text-xs font-extrabold tracking-widest text-[#141210] uppercase shadow-[4px_4px_0_#F3EBDC]"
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
                      className="chamfer-plate group relative flex h-full w-full cursor-pointer flex-col overflow-hidden border border-[#332D26] bg-[#1E1B18] text-left transition-all duration-150 hover:-translate-y-1 hover:border-[#F05A22] hover:shadow-[4px_4px_0_#F05A22] focus-visible:-translate-y-1 focus-visible:border-[#F05A22]"
                    >
                      {/* Visual Stage */}
                      <div
                        className={`relative w-full overflow-hidden border-b border-[#332D26] bg-[#141210] ${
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

                        {/* Plate Index & Category Chip */}
                        <span className="font-mono-tech absolute top-3 left-3 border border-[#332D26] bg-[#141210]/95 px-2 py-0.5 text-[11px] font-bold text-[#D4A14B]">
                          #{String(entry.sortOrder).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-mono-tech absolute bottom-3 left-3 border bg-[#141210]/95 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                            CATEGORY_BADGE_STYLE[entry.category] ?? 'border-[#D4A14B] text-[#D4A14B]'
                          }`}
                        >
                          {t.categories[entry.category]}
                        </span>

                        {/* Atlus -7deg Inspect Ribbon revealed on hover */}
                        <span
                          aria-hidden="true"
                          className="font-mono-tech absolute right-3 bottom-3 inline-flex -rotate-[7deg] items-center gap-1 bg-[#F05A22] px-2.5 py-1 text-[10px] font-black tracking-widest text-[#141210] uppercase opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          {t.blocks.inspectCta}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>

                      {/* Editorial Body */}
                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div>
                          <h3
                            className={`font-display leading-tight font-black tracking-wide text-[#F3EBDC] uppercase transition-colors group-hover:text-[#F05A22] ${
                              isLead ? 'text-3xl sm:text-4xl' : 'text-2xl'
                            }`}
                          >
                            {title}
                          </h3>
                          <p className="mt-1.5 text-sm font-medium text-[#AEA391]">{tagline}</p>
                          {isLead && (
                            <p className="mt-4 border-l-2 border-[#F05A22] pl-3 text-sm text-[#F3EBDC]/90">
                              {eli5}
                            </p>
                          )}
                        </div>

                        <div className="font-mono-tech mt-4 flex items-center justify-between border-t border-[#332D26] pt-3 text-[11px] text-[#AEA391]">
                          <span>
                            {entry.ingredients.length} {locale === 'en' ? 'PARTS' : 'ชิ้นส่วน'}
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold text-[#D4A14B] group-hover:text-[#F05A22]">
                            {entry.steps.length} {locale === 'en' ? 'STEPS' : 'ขั้นตอน'}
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
