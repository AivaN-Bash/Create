import { MotionConfig, useReducedMotion } from 'framer-motion';
import { Cog, RotateCcw, Wrench } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { BlocksMagazine } from './components/BlocksMagazine';
import { BuildsDiptych } from './components/BuildsDiptych';
import { EntryDetailModal } from './components/EntryDetailModal';
import { FarmsSpread } from './components/FarmsSpread';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import { TopNav } from './components/TopNav';
import { useAdminAuth } from './hooks/useAdminAuth';
import { useRoute } from './hooks/useRoute';
import { useWikiEntries } from './hooks/useWikiEntries';
import { useLocale } from './lib/i18n';
import type { WikiEntry } from './types/wiki';

const AdminStudio = lazy(() =>
  import('./components/AdminStudio').then((m) => ({ default: m.AdminStudio }))
);

export function App() {
  const { locale, toggleLocale, t } = useLocale();
  const { route, navigate } = useRoute();
  const wiki = useWikiEntries();
  const admin = useAdminAuth();
  const prefersReduced = useReducedMotion();

  const [selectedEntry, setSelectedEntry] = useState<WikiEntry | null>(null);
  const [introReplayToken, setIntroReplayToken] = useState<number>(0);

  const handleCloseModal = useCallback(() => {
    setSelectedEntry(null);
  }, []);

  useEffect(() => {
    setSelectedEntry(null);
  }, [route]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of wiki.blockEntries) {
      counts[entry.category] = (counts[entry.category] ?? 0) + 1;
    }
    return counts;
  }, [wiki.blockEntries]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#141210] text-[#F3EBDC]">
        <IntroCurtain
          enabled={route === '/'}
          replayToken={introReplayToken}
          t={t}
        />

        <TopNav
          route={route}
          locale={locale}
          t={t}
          sectionsKey={`${wiki.farmEntries.length > 0}-${wiki.buildEntries.length > 0}`}
          onToggleLocale={toggleLocale}
          onNavigate={navigate}
        />

        {route === '/admin' ? (
          <Suspense
            fallback={
              <main className="blueprint-bg flex min-h-screen items-center justify-center px-4 pt-24">
                <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#D4A14B] uppercase">
                  {t.states.loadingTitle}
                </p>
              </main>
            }
          >
            <AdminStudio
              entries={wiki.entries}
              loading={wiki.loading}
              error={wiki.error}
              onRetry={wiki.retry}
              locale={locale}
              t={t}
              pin={admin.pin}
              isUnlocked={admin.isUnlocked}
              verifying={admin.verifying}
              authError={admin.authError}
              onUnlock={admin.unlock}
              onLock={admin.lock}
              onAuthError={admin.handleAuthError}
              onCreate={wiki.addEntry}
              onUpdate={wiki.saveEntry}
              onDelete={wiki.removeEntry}
            />
          </Suspense>
        ) : (
          <main className="blueprint-bg">
            <HeroSection
              t={t}
              blockCount={wiki.blockEntries.length}
              farmCount={wiki.farmEntries.length}
              buildCount={wiki.buildEntries.length}
            />

            <BlocksMagazine
              entries={wiki.filteredBlocks}
              allBlocksCount={wiki.blockEntries.length}
              categoryCounts={categoryCounts}
              locale={locale}
              t={t}
              loading={wiki.loading}
              error={wiki.error}
              searchQuery={wiki.searchQuery}
              activeCategory={wiki.activeCategory}
              onSearchChange={wiki.setSearchQuery}
              onCategoryChange={wiki.setActiveCategory}
              onRetry={wiki.retry}
              onSelectEntry={setSelectedEntry}
            />

            <FarmsSpread
              farms={wiki.farmEntries}
              locale={locale}
              t={t}
              onSelectEntry={setSelectedEntry}
            />

            <BuildsDiptych
              builds={wiki.buildEntries}
              locale={locale}
              t={t}
              onSelectEntry={setSelectedEntry}
            />

            <footer className="border-t border-[#332D26] bg-[#0D0B0A] px-4 py-10 sm:px-8">
              <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#D4A14B]/60 bg-[#1E1B18] text-[#F05A22]">
                    <Cog className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-2xl leading-none font-black tracking-wide text-[#F3EBDC] uppercase">
                      {t.brand.prefix}: {t.brand.title}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[#AEA391]">
                      {t.brand.subtitle} · {wiki.entries.length} PLATES
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {!prefersReduced && (
                    <button
                      type="button"
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setIntroReplayToken((n) => n + 1);
                      }}
                      className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 border border-[#332D26] bg-[#1E1B18] px-3.5 py-2 text-xs font-bold text-[#F3EBDC] uppercase transition-colors hover:border-[#F05A22] hover:text-[#F05A22]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {locale === 'en' ? 'Replay Airship Intro' : 'เล่นอินโทรเรือเหาะอีกครั้ง'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 border border-[#D4A14B]/70 bg-[#1E1B18] px-3.5 py-2 text-xs font-bold text-[#D4A14B] uppercase transition-colors hover:bg-[#D4A14B] hover:text-[#141210]"
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    {t.nav.admin}
                  </button>
                </div>
              </div>
            </footer>
          </main>
        )}

        <EntryDetailModal
          entry={selectedEntry}
          locale={locale}
          t={t}
          onClose={handleCloseModal}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
