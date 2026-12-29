import { motion } from 'framer-motion';
import { ArrowLeft, Cog, Wrench } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppRoute } from '../hooks/useRoute';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale } from '../types/wiki';

type PublicRoute = '/' | '/blocks' | '/farms' | '/builds';

interface TopNavProps {
  route: AppRoute;
  locale: Locale;
  t: Dictionary;
  onToggleLocale: () => void;
  onNavigate: (next: AppRoute) => void;
}

export function TopNav({
  route,
  locale,
  t,
  onToggleLocale,
  onNavigate,
}: TopNavProps) {
  const [hoveredTab, setHoveredTab] = useState<PublicRoute | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navListRef = useRef<HTMLUListElement | null>(null);
  const tabRefs = useRef<Record<PublicRoute, HTMLButtonElement | null>>({
    '/': null,
    '/blocks': null,
    '/farms': null,
    '/builds': null,
  });

  const tabs: Array<{ id: PublicRoute; label: string; shortLabel: string }> = [
    { id: '/', label: t.nav.home, shortLabel: locale === 'en' ? 'Home' : 'หลัก' },
    { id: '/blocks', label: t.nav.blocks, shortLabel: locale === 'en' ? 'Blocks' : 'บล็อก' },
    { id: '/farms', label: t.nav.farms, shortLabel: locale === 'en' ? 'Farms' : 'ฟาร์ม' },
    { id: '/builds', label: t.nav.builds, shortLabel: locale === 'en' ? 'Builds' : 'สร้าง' },
  ];

  const isPublicRoute = route !== '/admin';
  const activeTab: PublicRoute = isPublicRoute ? route : '/';
  const targetTab = hoveredTab ?? activeTab;

  const measurePill = useCallback(() => {
    const listEl = navListRef.current;
    const tabEl = tabRefs.current[targetTab];
    if (!listEl || !tabEl) return;
    const listRect = listEl.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();
    setPillStyle({
      left: tabRect.left - listRect.left - listEl.clientLeft + listEl.scrollLeft,
      width: tabRect.width,
      opacity: 1,
    });
  }, [targetTab]);

  useEffect(() => {
    if (!isPublicRoute) return;
    measurePill();
  }, [measurePill, isPublicRoute, locale]);

  useEffect(() => {
    if (!isPublicRoute) return;
    const container = navListRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measurePill());
    observer.observe(container);
    return () => observer.disconnect();
  }, [measurePill, isPublicRoute]);

  useEffect(() => {
    setHoveredTab(null);
  }, [route]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 box-border px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto relative mx-auto flex w-full max-w-6xl min-w-0 items-center justify-between gap-2 rounded-full border-[1.5px] border-[#E6B84C]/45 bg-[#181E27]/95 px-3 py-2 shadow-[0_12px_32px_rgba(11,14,19,0.72)] backdrop-blur-md sm:px-5"
      >
        <span aria-hidden="true" className="hidden sm:block absolute top-1.5 left-4 h-1 w-1 rounded-full bg-[#E6B84C]/80" />
        <span aria-hidden="true" className="hidden sm:block absolute bottom-1.5 left-4 h-1 w-1 rounded-full bg-[#E6B84C]/80" />
        <span aria-hidden="true" className="hidden sm:block absolute top-1.5 right-4 h-1 w-1 rounded-full bg-[#E6B84C]/80" />
        <span aria-hidden="true" className="hidden sm:block absolute right-4 bottom-1.5 h-1 w-1 rounded-full bg-[#E6B84C]/80" />

        {/* Brand Emblem */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          aria-label="Create Aeronautics Home"
          className="group flex shrink-0 cursor-pointer items-center gap-2 rounded-full p-0.5 text-left transition-colors sm:px-1.5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E6B84C]/65 bg-[#11151B] text-[#E6B84C] sm:h-8 sm:w-8">
            <Cog className="h-3.5 w-3.5 transition-transform duration-700 group-hover:rotate-180 sm:h-4 sm:w-4" />
          </span>
          <span className="hidden flex-col leading-none md:flex">
            <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#58B8B0]">
              {t.brand.prefix}
            </span>
            <span className="font-display text-lg font-black tracking-wide text-[#EFECE4]">
              {t.brand.title}
            </span>
          </span>
        </button>

        {/* Center sliding brass pill nav (on public pages) or Back button (on /admin) */}
        {isPublicRoute ? (
          <ul
            ref={navListRef}
            onMouseLeave={() => setHoveredTab(null)}
            className="no-scrollbar relative flex min-w-0 items-center overflow-x-auto rounded-full border border-[#2B3544] bg-[#11151B]/95 p-0.5 sm:p-1"
          >
            <motion.li
              aria-hidden="true"
              animate={{
                x: pillStyle.left,
                width: pillStyle.width,
                opacity: pillStyle.opacity,
              }}
              transition={springs.snappy}
              className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 z-0 rounded-full bg-[#E6B84C] sm:top-1 sm:bottom-1"
            />
            {tabs.map((tab) => {
              const isHighlighted = targetTab === tab.id;
              return (
                <li key={tab.id} className="relative z-10 shrink-0">
                  <button
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    aria-current={activeTab === tab.id ? 'page' : undefined}
                    onMouseEnter={() => setHoveredTab(tab.id)}
                    onFocus={() => setHoveredTab(tab.id)}
                    onBlur={() => setHoveredTab(null)}
                    onClick={() => onNavigate(tab.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-bold tracking-wide transition-colors sm:px-4 sm:py-1.5 sm:text-sm ${
                      isHighlighted ? 'text-[#11151B]' : 'text-[#EFECE4] hover:text-[#11151B]'
                    }`}
                  >
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex min-w-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#2B3544] bg-[#11151B] px-3 py-1.5 text-xs font-bold tracking-wide text-[#EFECE4] transition-colors hover:border-[#E6B84C] hover:bg-[#E6B84C] hover:text-[#11151B] sm:px-4 sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="truncate">{t.nav.backToWiki}</span>
          </button>
        )}

        {/* Right Controls: EN/TH Rocker + Brass Wrench Admin Keycap */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={t.nav.langToggleAria}
            className="font-mono-tech flex cursor-pointer items-center overflow-hidden rounded-full border border-[#2B3544] bg-[#11151B] p-0.5 text-[10px] font-bold sm:text-[11px]"
          >
            <span
              className={`rounded-full px-1.5 py-0.5 transition-colors sm:px-2 sm:py-1 ${
                locale === 'en' ? 'bg-[#EFECE4] text-[#11151B]' : 'text-[#9AA5B4]'
              }`}
            >
              EN
            </span>
            <span
              className={`rounded-full px-1.5 py-0.5 transition-colors sm:px-2 sm:py-1 ${
                locale === 'th' ? 'bg-[#EFECE4] text-[#11151B]' : 'text-[#9AA5B4]'
              }`}
            >
              TH
            </span>
          </button>

          <motion.button
            type="button"
            aria-label={t.nav.admin}
            whileHover={{ scale: 1.04, rotate: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={springs.snappy}
            onClick={() => onNavigate(route === '/admin' ? '/' : '/admin')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-1.5 text-xs font-bold transition-colors sm:px-3 ${
              route === '/admin'
                ? 'border-[#E6B84C] bg-[#E6B84C] text-[#11151B]'
                : 'border-[#E6B84C]/70 bg-[#11151B] text-[#E6B84C] hover:bg-[#E6B84C] hover:text-[#11151B]'
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{t.nav.admin}</span>
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
