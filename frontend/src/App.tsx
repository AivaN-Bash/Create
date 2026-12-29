import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Cog, RotateCcw, Wrench } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BlocksMagazine } from './components/BlocksMagazine';
import { BuildsDiptych } from './components/BuildsDiptych';
import { EntryDetailModal } from './components/EntryDetailModal';
import { FarmsSpread } from './components/FarmsSpread';
import { HeroSection } from './components/HeroSection';
import { HomePortals } from './components/HomePortals';
import { IntroCurtain } from './components/IntroCurtain';
import { TopNav } from './components/TopNav';
import { useAdminAuth } from './hooks/useAdminAuth';
import { useRoute } from './hooks/useRoute';
import { useWikiEntries } from './hooks/useWikiEntries';
import { useLocale } from './lib/i18n';
import { springs } from './lib/motion';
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

  const pageTransition = prefersReduced
    ? { duration: 0.12 }
    : springs.posterReveal;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#11151B] text-[#EFECE4]">
        <IntroCurtain
          enabled={route === '/'}
          replayToken={introReplayToken}
          t={t}
        />

        <TopNav
          route={route}
          locale={locale}
          t={t}
          onToggleLocale={toggleLocale}
          onNavigate={navigate}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={pageTransition}
          >
            {route === '/admin' ? (
              <Suspense
                fallback={
                  <main className="blueprint-bg flex min-h-screen items-center justify-center px-4 pt-24">
                    <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#E6B84C] uppercase">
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
                {route === '/' && (
                  <>
                    <HeroSection t={t} onNavigate={navigate} />
                    <HomePortals t={t} onNavigate={navigate} />
                  </>
                )}

                {route === '/blocks' && (
                  <BlocksMagazine
                    entries={wiki.filteredBlocks}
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
                )}

                {route === '/farms' && (
                  <FarmsSpread
                    farms={wiki.farmEntries}
                    loading={wiki.loading}
                    error={wiki.error}
                    onRetry={wiki.retry}
                    locale={locale}
                    t={t}
                    onSelectEntry={setSelectedEntry}
                  />
                )}

                {route === '/builds' && (
                  <BuildsDiptych
                    builds={wiki.buildEntries}
                    loading={wiki.loading}
                    error={wiki.error}
                    onRetry={wiki.retry}
                    locale={locale}
                    t={t}
                    onSelectEntry={setSelectedEntry}
                  />
                )}

                <footer className="border-t border-[#2B3544] bg-[#0B0E13] px-4 py-10 sm:px-8">
                  <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center border border-[#E6B84C]/60 bg-[#181E27] text-[#E6B84C]">
                        <Cog className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-2xl leading-none font-black tracking-wide text-[#EFECE4] uppercase">
                          {t.brand.prefix}: {t.brand.title}
                        </p>
                        <p className="font-mono-tech text-[11px] text-[#9AA5B4]">
                          {t.brand.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {route === '/' && !prefersReduced && (
                        <button
                          type="button"
                          onClick={() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setIntroReplayToken((n) => n + 1);
                          }}
                          className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 border border-[#2B3544] bg-[#181E27] px-3.5 py-2 text-xs font-bold text-[#EFECE4] uppercase transition-colors hover:border-[#E6B84C] hover:text-[#E6B84C]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          {locale === 'en' ? 'Replay Airship Intro' : 'เล่นอินโทรเรือเหาะอีกครั้ง'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => navigate('/admin')}
                        className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 border border-[#E6B84C]/70 bg-[#181E27] px-3.5 py-2 text-xs font-bold text-[#E6B84C] uppercase transition-colors hover:bg-[#E6B84C] hover:text-[#11151B]"
                      >
                        <Wrench className="h-3.5 w-3.5" />
                        {t.nav.admin}
                      </button>
                    </div>
                  </div>
                </footer>
              </main>
            )}
          </motion.div>
        </AnimatePresence>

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
