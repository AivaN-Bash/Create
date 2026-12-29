import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Dictionary } from '../lib/i18n';
import { springs } from '../lib/motion';

const INTRO_SESSION_KEY = 'create-wiki-intro-seen';

interface IntroCurtainProps {
  enabled: boolean;
  replayToken: number;
  t: Dictionary;
}

function prefersReducedSync(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function IntroCurtain({ enabled, replayToken, t }: IntroCurtainProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (!enabled || prefersReducedSync()) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (replayToken > 0 && enabled && !prefersReduced) {
      setVisible(true);
    }
  }, [replayToken, enabled, prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !enabled) {
      setVisible(false);
    }
  }, [prefersReduced, enabled]);

  useEffect(() => {
    if (!visible) return;

    const finish = () => {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setVisible(false);
    };

    const timer = window.setTimeout(finish, 920);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Workshop Intro"
          onClick={dismiss}
          initial={{ x: '0%', opacity: 1 }}
          animate={{ x: '0%', opacity: 1 }}
          exit={{
            x: '108%',
            opacity: 0,
            transition: springs.introSlash,
          }}
          className="fixed inset-0 z-[60] flex cursor-pointer items-center justify-center overflow-hidden bg-[#11151B] will-change-transform"
        >
          {/* -7deg burnished brass leading slash */}
          <motion.div
            initial={{ x: '-115%', rotate: -7 }}
            animate={{ x: '115%', rotate: -7 }}
            transition={springs.introSlash}
            className="pointer-events-none absolute -inset-y-24 w-[44vw] bg-gradient-to-r from-transparent via-[#E6B84C]/80 to-[#E6B84C]"
          />

          <div className="pointer-events-none relative z-10 text-center">
            <p className="font-mono-tech text-xs tracking-[0.28em] text-[#58B8B0]">
              {t.intro.badge}
            </p>
            <p className="font-display mt-2 text-6xl font-black tracking-tight text-[#EFECE4] sm:text-8xl">
              CREATE: AERONAUTICS
            </p>
          </div>

          <motion.img
            src="/assets/airship-hero.webp"
            alt=""
            width={735}
            height={559}
            decoding="async"
            fetchPriority="high"
            initial={{ x: '-65vw', y: '34vh', rotate: -14, scale: 0.62, opacity: 0.9 }}
            animate={{ x: '58vw', y: '-30vh', rotate: 8, scale: 1.04, opacity: 1 }}
            transition={springs.introSlash}
            className="pointer-events-none absolute z-20 w-[340px] max-w-[70vw] select-none drop-shadow-[0_24px_40px_rgba(11,14,19,0.9)] sm:w-[460px]"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="font-mono-tech absolute right-6 bottom-6 z-30 border border-[#E6B84C]/60 bg-[#181E27] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#EFECE4] uppercase transition-colors hover:bg-[#E6B84C] hover:text-[#11151B]"
          >
            {t.intro.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
