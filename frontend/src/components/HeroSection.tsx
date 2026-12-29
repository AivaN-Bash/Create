import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, Compass, Flame } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';

interface HeroSectionProps {
  t: Dictionary;
  blockCount: number;
  farmCount: number;
  buildCount: number;
}

export function HeroSection({
  t,
  blockCount,
  farmCount,
  buildCount,
}: HeroSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width && width > 0) {
        setViewportWidth(width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, springs.heroAirship);
  const cogProgress = useSpring(scrollYProgress, springs.cogFlywheel);

  const travelX = Math.max(260, viewportWidth * 0.44);

  // Airship flight path: enters right-low -> banks dead-center -> flies high left
  const airshipX = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReduced ? [0, 0, 0] : [travelX * 0.55, 0, -travelX * 0.65]
  );
  const airshipY = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReduced ? [0, 0, 0] : [56, -8, -74]
  );
  const airshipRotate = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReduced ? [0, 0, 0] : [-10, -2, 8]
  );
  const airshipScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [0.84, 1.06, 0.92]
  );

  // Opposing typography parallax
  const rearTextX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['3%', '-6%']
  );
  const frontTextX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-3%', '5%']
  );

  // Background flywheel cogs
  const cogRotateA = useTransform(cogProgress, [0, 1], prefersReduced ? [0, 0] : [0, 110]);
  const cogRotateB = useTransform(cogProgress, [0, 1], prefersReduced ? [0, 0] : [0, -145]);

  return (
    <section
      id="hero"
      ref={trackRef}
      style={{ overflowX: 'clip' }}
      className="relative h-[215vh] w-full bg-[#141210]"
    >
      <div className="blueprint-bg sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-4 pt-24 pb-10 sm:px-8 lg:px-14">
        {/* Layer z-5: Slow-turning giant mechanical cog silhouettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
        >
          <motion.svg
            style={{ rotate: cogRotateA }}
            viewBox="0 0 200 200"
            className="absolute -top-24 -left-24 h-[380px] w-[380px] text-[#24201B] sm:h-[520px] sm:w-[520px]"
          >
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="none"
              stroke="currentColor"
              strokeWidth="20"
              strokeDasharray="18 14"
            />
            <circle cx="100" cy="100" r="46" fill="none" stroke="currentColor" strokeWidth="8" />
          </motion.svg>
          <motion.svg
            style={{ rotate: cogRotateB }}
            viewBox="0 0 200 200"
            className="absolute -right-28 -bottom-24 h-[420px] w-[420px] text-[#24201B] sm:h-[560px] sm:w-[560px]"
          >
            <circle
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke="currentColor"
              strokeWidth="22"
              strokeDasharray="22 14"
            />
            <circle cx="100" cy="100" r="42" fill="none" stroke="currentColor" strokeWidth="8" />
          </motion.svg>
        </div>

        {/* Top Issue Stamp Strip */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-[#332D26] pb-3">
          <span className="font-mono-tech inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#D4A14B] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#F05A22]" />
            {t.hero.issueTag}
          </span>
          <div className="font-mono-tech hidden items-center gap-5 text-[11px] font-bold tracking-[0.16em] text-[#AEA391] sm:flex">
            <span>
              <strong className="text-[#F3EBDC]">{blockCount || 35}</strong> {t.hero.statsBlocks}
            </span>
            <span className="text-[#D4A14B]">/</span>
            <span>
              <strong className="text-[#F3EBDC]">{farmCount || 3}</strong> {t.hero.statsFarms}
            </span>
            <span className="text-[#D4A14B]">/</span>
            <span>
              <strong className="text-[#F3EBDC]">{buildCount || 2}</strong> {t.hero.statsBuilds}
            </span>
          </div>
        </div>

        {/* 3-Layer Editorial Z-Sandwich Stage */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center justify-center">
          {/* Layer z-15: Rear solid Bone Masthead */}
          <motion.div
            style={{ x: rearTextX }}
            className="pointer-events-none absolute inset-x-0 top-[14%] z-[15] flex flex-col items-center select-none sm:top-[10%]"
          >
            <h1 className="font-display text-center text-[23vw] leading-[0.82] font-black tracking-[-0.03em] text-[#F3EBDC] uppercase sm:text-[18vw] lg:text-[196px]">
              {t.brand.prefix}
              <span className="sr-only">: {t.brand.title}</span>
            </h1>
          </motion.div>

          {/* Layer z-20: Voxel Airship Hero Cutout */}
          <motion.div
            style={{
              x: airshipX,
              y: airshipY,
              rotate: airshipRotate,
              scale: airshipScale,
            }}
            className="relative z-[20] flex items-center justify-center will-change-transform"
          >
            <img
              src="/assets/airship-hero.webp"
              alt="Create Aeronautics voxel hot-air airship with wooden hull, brass gears, and spinning sails"
              width={735}
              height={559}
              fetchPriority="high"
              decoding="async"
              className="w-[310px] max-w-[82vw] select-none drop-shadow-[0_28px_36px_rgba(13,11,10,0.85)] sm:w-[480px] lg:w-[610px]"
            />
          </motion.div>

          {/* Layer z-25: Front Hollow Stroke Outline */}
          <motion.div
            style={{ x: frontTextX }}
            className="pointer-events-none absolute inset-x-0 bottom-[13%] z-[25] flex flex-col items-center select-none sm:bottom-[10%]"
          >
            <span
              aria-hidden="true"
              className="font-display hero-stroke-text text-center text-[14.5vw] leading-[0.86] font-black tracking-[0.02em] uppercase sm:text-[12vw] lg:text-[148px]"
            >
              {t.brand.title}
            </span>
          </motion.div>
        </div>

        {/* Bottom Editorial Lead & CTA Bar */}
        <div className="relative z-30 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-4 border-t border-[#332D26] pt-4 md:grid-cols-12">
          <p className="max-w-xl text-sm text-[#F3EBDC]/90 sm:text-base md:col-span-6">
            {t.hero.lead}
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
            <a
              href="#blocks"
              className="chamfer-plate-sm inline-flex items-center gap-2 bg-[#F05A22] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#141210] uppercase shadow-[4px_4px_0_#F3EBDC] transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              <Flame className="h-4 w-4" />
              {t.hero.ctaBlocks}
            </a>
            <a
              href="#farms"
              className="chamfer-plate-sm inline-flex items-center gap-2 border border-[#D4A14B] bg-[#1E1B18] px-4 py-2.5 text-xs font-bold tracking-wider text-[#F3EBDC] uppercase transition-colors hover:bg-[#D4A14B] hover:text-[#141210] sm:text-sm"
            >
              {t.hero.ctaFarms}
            </a>
          </div>

          <div className="font-mono-tech hidden items-center justify-end gap-2 text-[11px] font-bold tracking-[0.2em] text-[#D4A14B] md:col-span-2 md:flex">
            <span>{t.hero.scrollCue}</span>
            <ArrowDown className="h-4 w-4 motion-safe:animate-bounce text-[#F05A22]" />
          </div>
        </div>
      </div>

      {/* Single -7deg bottom architectural slice transitioning into Section 01 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-1 z-30 h-14 bg-[#141210]"
        style={{ clipPath: 'polygon(0 70%, 100% 0, 100% 100%, 0 100%)' }}
      />
    </section>
  );
}
