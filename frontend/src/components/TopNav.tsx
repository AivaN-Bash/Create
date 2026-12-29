import { motion } from 'framer-motion';
import { ArrowLeft, Cog, Wrench } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppRoute } from '../hooks/useRoute';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { Locale } from '../types/wiki';

type SectionId = 'hero' | 'blocks' | 'farms' | 'builds';

interface TopNavProps {
  route: AppRoute;
  locale: Locale;
  t: Dictionary;
  sectionsKey: string;
  onToggleLocale: () => void;
  onNavigate: (next: AppRoute) => void;
}

export function TopNav({
  route,
  locale,
  t,
  sectionsKey,
  onToggleLocale,
  onNavigate,
}: TopNavProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [hoveredSection, setHoveredSection] = useState<SectionId | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navListRef = useRef<HTMLUListElement | null>(null);
  const tabRefs = useRef<Record<SectionId, HTMLButtonElement | null>>({
    hero: null,
    blocks: null,
    farms: null,
    builds: null,
  });

  const tabs: Array<{ id: SectionId; label: string; shortLabel: string }> = [
    { id: 'hero', label: locale === 'en' ? 'Home' : 'หน้าแรก', shortLabel: locale === 'en' ? 'Home' : 'หลัก' },
    { id: 'blocks', label: t.nav.blocks, shortLabel: locale === 'en' ? 'Blocks' : 'บล็อก' },
    { id: 'farms', label: t.nav.farms, shortLabel: locale === 'en' ? 'Farms' : 'ฟาร์ม' },
    { id: 'builds', label: t.nav.builds, shortLabel: locale === 'en' ? 'Builds' : 'สร้าง' },
  ];

  const targetTab = hoveredSection ?? activeSection;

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
    if (route !== '/') return;
    measurePill();
  }, [measurePill, route, locale]);

  useEffect(() => {
    if (route !== '/') return;
    const container = navListRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measurePill());
    observer.observe(container);
    return () => observer.disconnect();
  }, [measurePill, route]);

  useEffect(() => {
    if (route !== '/' || typeof IntersectionObserver === 'undefined') return;
    const sectionIds: SectionId[] = ['hero', 'blocks', 'farms', 'builds'];
    const visibility = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id as SectionId, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best: SectionId | null = null;
        let maxRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibility.get(id) ?? 0;
          if (ratio > maxRatio) {
            maxRatio = ratio;
            best = id;
          }
        }
        if (best) {
          setActiveSection(best);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [route, sectionsKey]);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-2.5 z-40 flex justify-center px-2 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto relative flex w-full max-w-5xl items-center justify-between gap-1.5 rounded-full border-[1.5px] border-[#D4A14B]/45 bg-[#1E1B18]/92 px-2 py-1.5 shadow-[0_12px_32px_rgba(13,11,10,0.65)] backdrop-blur-md sm:gap-2 sm:px-4 sm:py-2"
      >
        <span aria-hidden="true" className="hidden sm:block absolute top-1.5 left-4 h-1 w-1 rounded-full bg-[#D4A14B]/80" />
        <span aria-hidden="true" className="hidden sm:block absolute bottom-1.5 left-4 h-1 w-1 rounded-full bg-[#D4A14B]/80" />
        <span aria-hidden="true" className="hidden sm:block absolute top-1.5 right-4 h-1 w-1 rounded-full bg-[#D4A14B]/80" />
        <span aria-hidden="true" className="hidden sm:block absolute right-4 bottom-1.5 h-1 w-1 rounded-full bg-[#D4A14B]/80" />

        {/* Brand Emblem */}
        <button
          type="button"
          onClick={() => {
            if (route !== '/') {
              onNavigate('/');
            } else {
              scrollToSection('hero');
            }
          }}
          aria-label="Create Aeronautics Home"
          className="group flex shrink-0 cursor-pointer items-center gap-2 rounded-full p-1 text-left transition-colors sm:px-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A14B]/60 bg-[#141210] text-[#F05A22] sm:h-8 sm:w-8">
            <Cog className="h-3.5 w-3.5 transition-transform duration-700 group-hover:rotate-180 sm:h-4 sm:w-4" />
          </span>
          <span className="hidden flex-col leading-none md:flex">
            <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4A14B]">
              {t.brand.prefix}
            </span>
            <span className="font-display text-lg font-black tracking-wide text-[#F3EBDC]">
              {t.brand.title}
            </span>
          </span>
        </button>

        {/* Center sliding spring pill nav (on /) or Back button (on /admin) */}
        {route === '/' ? (
          <ul
            ref={navListRef}
            onMouseLeave={() => setHoveredSection(null)}
            className="no-scrollbar relative flex min-w-0 items-center overflow-x-auto rounded-full border border-[#332D26] bg-[#141210]/90 p-0.5 sm:p-1"
          >
            <motion.li
              aria-hidden="true"
              animate={{
                x: pillStyle.left,
                width: pillStyle.width,
                opacity: pillStyle.opacity,
              }}
              transition={springs.snappy}
              className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 z-0 rounded-full bg-[#F05A22] sm:top-1 sm:bottom-1"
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
                    onMouseEnter={() => setHoveredSection(tab.id)}
                    onFocus={() => setHoveredSection(tab.id)}
                    onBlur={() => setHoveredSection(null)}
                    onClick={() => scrollToSection(tab.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-bold tracking-wide transition-colors sm:px-4 sm:py-1.5 sm:text-sm ${
                      isHighlighted ? 'text-[#141210]' : 'text-[#F3EBDC] hover:text-[#141210]'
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
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#332D26] bg-[#141210] px-3 py-1.5 text-xs font-bold tracking-wide text-[#F3EBDC] transition-colors hover:border-[#F05A22] hover:bg-[#F05A22] hover:text-[#141210] sm:px-4 sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="whitespace-nowrap">{t.nav.backToWiki}</span>
          </button>
        )}

        {/* Right Controls: EN/TH Rocker + Brass Wrench Admin Keycap */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={t.nav.langToggleAria}
            className="font-mono-tech flex cursor-pointer items-center overflow-hidden rounded-full border border-[#332D26] bg-[#141210] p-0.5 text-[10px] font-bold sm:text-[11px]"
          >
            <span
              className={`rounded-full px-1.5 py-0.5 transition-colors sm:px-2 sm:py-1 ${
                locale === 'en' ? 'bg-[#F3EBDC] text-[#141210]' : 'text-[#AEA391]'
              }`}
            >
              EN
            </span>
            <span
              className={`rounded-full px-1.5 py-0.5 transition-colors sm:px-2 sm:py-1 ${
                locale === 'th' ? 'bg-[#F3EBDC] text-[#141210]' : 'text-[#AEA391]'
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
                ? 'border-[#D4A14B] bg-[#D4A14B] text-[#141210]'
                : 'border-[#D4A14B]/70 bg-[#141210] text-[#D4A14B] hover:bg-[#D4A14B] hover:text-[#141210]'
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
