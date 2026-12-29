import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { AppRoute } from '../hooks/useRoute';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';
import type { EntryCategory } from '../types/wiki';
import { ContraptionDiagram } from './ContraptionDiagram';

interface HomePortalsProps {
  t: Dictionary;
  onNavigate: (next: AppRoute) => void;
}

interface PortalCardSpec {
  route: AppRoute;
  title: string;
  pitch: string;
  cta: string;
  visualKey: string;
  category: EntryCategory;
  tag: string;
  spanClass: string;
  accentBorder: string;
}

export function HomePortals({ t, onNavigate }: HomePortalsProps) {
  const portals: PortalCardSpec[] = [
    {
      route: '/blocks',
      title: t.portals.blocksTitle,
      pitch: t.portals.blocksPitch,
      cta: t.portals.blocksCta,
      visualKey: 'gyroscopic-propeller-bearing',
      category: 'FLIGHT',
      tag: t.blocks.sectionKicker,
      spanClass: 'lg:col-span-7 lg:row-span-2',
      accentBorder: 'hover:border-[#E6B84C] hover:shadow-[4px_4px_0_#E6B84C]',
    },
    {
      route: '/farms',
      title: t.portals.farmsTitle,
      pitch: t.portals.farmsPitch,
      cta: t.portals.farmsCta,
      visualKey: 'ez-brass-farm',
      category: 'STARTER_FARM',
      tag: t.farms.sectionKicker,
      spanClass: 'lg:col-span-5',
      accentBorder: 'hover:border-[#5CC47E] hover:shadow-[4px_4px_0_#5CC47E]',
    },
    {
      route: '/builds',
      title: t.portals.buildsTitle,
      pitch: t.portals.buildsPitch,
      cta: t.portals.buildsCta,
      visualKey: 'basic-airship-build',
      category: 'STARTER_BUILD',
      tag: t.builds.sectionKicker,
      spanClass: 'lg:col-span-5',
      accentBorder: 'hover:border-[#58B8B0] hover:shadow-[4px_4px_0_#58B8B0]',
    },
  ];

  return (
    <section className="relative mx-auto w-full max-w-7xl px-4 pt-16 pb-28 sm:px-8 lg:px-10">
      {/* Section Header */}
      <div className="mb-10 border-b border-[#2B3544] pb-7">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-[3px] w-6 bg-[#E6B84C]" />
          <p className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#58B8B0] uppercase">
            {t.portals.kicker}
          </p>
        </div>
        <h2 className="font-display mt-2 text-5xl leading-[0.94] font-black tracking-tight text-[#EFECE4] uppercase sm:text-6xl">
          {t.portals.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#9AA5B4] sm:text-base">
          {t.portals.lead}
        </p>
      </div>

      {/* Asymmetric 3-Card Editorial Chapter Portals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {portals.map((portal, idx) => {
          const isLead = idx === 0;
          return (
            <motion.article
              key={portal.route}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={springs.posterReveal}
              className={portal.spanClass}
            >
              <button
                type="button"
                onClick={() => onNavigate(portal.route)}
                className={`chamfer-plate group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden border border-[#2B3544] bg-[#181E27] text-left transition-all duration-150 hover:-translate-y-1 ${portal.accentBorder}`}
              >
                {/* Subtle cropped brass cog silhouette behind card content (zero digits) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 160"
                  className="pointer-events-none absolute -right-10 -bottom-10 z-[1] h-40 w-40 text-[#1C232E] transition-transform duration-500 group-hover:rotate-45"
                >
                  <circle
                    cx="80"
                    cy="80"
                    r="58"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="16"
                    strokeDasharray="16 12"
                  />
                  <circle cx="80" cy="80" r="28" fill="none" stroke="currentColor" strokeWidth="6" />
                </svg>

                {/* Diagram Bay */}
                <div
                  className={`relative z-10 w-full overflow-hidden border-b border-[#2B3544] bg-[#11151B] ${
                    isLead ? 'h-60 sm:h-72' : 'h-40'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-1">
                    <ContraptionDiagram
                      visualKey={portal.visualKey}
                      category={portal.category}
                      alt={portal.title}
                      className="h-full w-full"
                    />
                  </div>
                  <span className="font-mono-tech absolute top-3 left-3 border border-[#2B3544] bg-[#11151B]/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#58B8B0] uppercase">
                    {portal.tag}
                  </span>
                </div>

                {/* Editorial Pitch & Brass CTA */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <h3
                      className={`font-display font-black tracking-wide text-[#EFECE4] uppercase transition-colors group-hover:text-[#E6B84C] ${
                        isLead ? 'text-4xl sm:text-5xl' : 'text-3xl'
                      }`}
                    >
                      {portal.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#9AA5B4] sm:text-base">
                      {portal.pitch}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#2B3544] pt-4">
                    <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#E6B84C] uppercase transition-colors group-hover:text-[#F5CE6E]">
                      {portal.cta}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
