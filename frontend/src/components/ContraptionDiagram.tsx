import { memo, useEffect, useState } from 'react';
import type { EntryCategory } from '../types/wiki';

interface ContraptionDiagramProps {
  visualKey: string;
  category?: EntryCategory;
  mediaUrl?: string | null;
  alt: string;
  className?: string;
  animate?: boolean;
}

const ACCENT_BY_CATEGORY: Record<EntryCategory, string> = {
  FLIGHT: '#58B8B0',
  PHYSICS: '#E6B84C',
  SENSORS: '#58B8B0',
  OFFROAD: '#E6B84C',
  STARTER_FARM: '#5CC47E',
  STARTER_BUILD: '#E6B84C',
};

function isSafeMediaUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (trimmed.includes('..') || trimmed.includes('\\') || lower.includes('%2e')) {
    return false;
  }
  return /^(\/uploads\/|https?:\/\/)/i.test(trimmed);
}

function renderDiagramBody(key: string, accent: string) {
  switch (key) {
    case 'hot-air-envelope':
      return (
        <g className="svg-bob">
          <ellipse cx="120" cy="66" rx="50" ry="42" fill="#EFECE4" stroke="#2B3544" strokeWidth="3" />
          <path d="M72 66 Q120 52 168 66 Q120 80 72 66 Z" fill="#E6B84C" />
          <path d="M96 27 Q92 66 100 105 M144 27 Q148 66 140 105" stroke="#11151B" strokeWidth="2" fill="none" opacity="0.45" />
          <rect x="104" y="106" width="32" height="10" rx="2" fill="#E6B84C" />
          <line x1="108" y1="116" x2="104" y2="132" stroke="#9AA5B4" strokeWidth="2" />
          <line x1="132" y1="116" x2="136" y2="132" stroke="#9AA5B4" strokeWidth="2" />
          <rect x="98" y="132" width="44" height="14" rx="2" fill="#7D5836" stroke="#E6B84C" strokeWidth="2" />
        </g>
      );

    case 'hot-air-burner':
      return (
        <g>
          <rect x="84" y="100" width="72" height="36" rx="4" fill="#202834" stroke="#E6B84C" strokeWidth="2.5" />
          <rect x="96" y="88" width="48" height="14" fill="#354152" stroke="#EFECE4" strokeWidth="1.5" />
          <g className="svg-flame">
            <path d="M120 34 C138 56 144 74 120 88 C96 74 102 56 120 34 Z" fill="#E6963B" />
            <path d="M120 52 C130 66 132 76 120 86 C108 76 110 66 120 52 Z" fill="#EFECE4" />
          </g>
          <circle cx="102" cy="118" r="5" fill="#E6963B" />
          <circle cx="138" cy="118" r="5" fill="#E6B84C" />
        </g>
      );

    case 'steam-vent':
      return (
        <g>
          <rect x="44" y="64" width="66" height="36" rx="4" fill="#9E6A43" stroke="#EFECE4" strokeWidth="2" />
          <polygon points="110,58 136,68 136,96 110,106" fill="#E6B84C" stroke="#11151B" strokeWidth="2" />
          <g className="svg-steam">
            <circle cx="156" cy="82" r="14" fill="#EFECE4" opacity="0.85" />
            <circle cx="176" cy="74" r="18" fill="#EFECE4" opacity="0.6" />
            <circle cx="192" cy="86" r="12" fill={accent} opacity="0.55" />
          </g>
          <rect x="60" y="54" width="24" height="10" fill="#E6B84C" />
        </g>
      );

    case 'propeller-bearing':
    case 'gyroscopic-propeller-bearing':
      return (
        <g>
          {key === 'gyroscopic-propeller-bearing' && (
            <circle cx="120" cy="82" r="52" fill="none" stroke="#58B8B0" strokeWidth="2" strokeDasharray="8 6" className="svg-spin-rev" />
          )}
          <rect x="92" y="54" width="56" height="56" rx="6" fill="#202834" stroke="#E6B84C" strokeWidth="2.5" />
          <g className="svg-spin-fast">
            <rect x="113" y="28" width="14" height="108" rx="6" fill="#E6B84C" stroke="#EFECE4" strokeWidth="1.5" />
            <rect x="66" y="75" width="108" height="14" rx="6" fill="#EFECE4" stroke="#11151B" strokeWidth="1.5" />
          </g>
          <circle cx="120" cy="82" r="12" fill="#58B8B0" stroke="#11151B" strokeWidth="2.5" />
        </g>
      );

    case 'wooden-propeller':
    case 'andesite-propeller':
    case 'smart-propeller': {
      const bladeFill =
        key === 'wooden-propeller' ? '#B3804E' : key === 'andesite-propeller' ? '#8A96A6' : '#E6B84C';
      const tipFill = key === 'smart-propeller' ? '#58B8B0' : '#E6B84C';
      return (
        <g>
          <g className="svg-spin-fast">
            <path d="M120 82 L108 24 L132 24 Z" fill={bladeFill} stroke="#11151B" strokeWidth="2" />
            <path d="M120 82 L108 140 L132 140 Z" fill={bladeFill} stroke="#11151B" strokeWidth="2" />
            <path d="M120 82 L178 70 L178 94 Z" fill={bladeFill} stroke="#11151B" strokeWidth="2" />
            <path d="M120 82 L62 70 L62 94 Z" fill={bladeFill} stroke="#11151B" strokeWidth="2" />
            <circle cx="120" cy="30" r="4" fill={tipFill} />
            <circle cx="120" cy="134" r="4" fill={tipFill} />
            <circle cx="172" cy="82" r="4" fill={tipFill} />
            <circle cx="68" cy="82" r="4" fill={tipFill} />
          </g>
          <circle cx="120" cy="82" r="14" fill="#202834" stroke="#EFECE4" strokeWidth="2.5" />
          <circle cx="120" cy="82" r="5" fill={tipFill} />
        </g>
      );
    }

    case 'levitite':
    case 'pearlescent-levitite': {
      const gemFill = key === 'pearlescent-levitite' ? '#C9B5F5' : '#58B8B0';
      return (
        <g>
          <g className="svg-bob">
            <polygon points="120,28 164,62 148,118 92,118 76,62" fill={gemFill} stroke="#EFECE4" strokeWidth="2.5" />
            <polygon points="120,28 148,118 164,62" fill="#FFFFFF" opacity="0.24" />
            <polygon points="120,50 138,76 120,100 102,76" fill="#E6B84C" opacity="0.7" />
          </g>
          <path d="M84 134 L120 122 L156 134" fill="none" stroke="#E6B84C" strokeWidth="2.5" className="svg-pulse" />
          <path d="M96 144 L120 134 L144 144" fill="none" stroke="#EFECE4" strokeWidth="2" opacity="0.7" />
        </g>
      );
    }

    case 'airfoil-sail':
      return (
        <g className="svg-bob">
          <path d="M40 94 Q95 48 198 76 Q142 98 40 94 Z" fill="#EFECE4" stroke="#E6B84C" strokeWidth="3" />
          <line x1="88" y1="68" x2="88" y2="94" stroke="#2B3544" strokeWidth="2.5" />
          <line x1="138" y1="66" x2="138" y2="90" stroke="#2B3544" strokeWidth="2.5" />
          <path d="M52 54 Q112 32 184 54" fill="none" stroke="#58B8B0" strokeWidth="2.5" strokeDasharray="6 4" />
          <polygon points="184,54 174,48 176,58" fill="#58B8B0" />
        </g>
      );

    case 'mounted-potato-cannon':
      return (
        <g>
          <rect x="62" y="108" width="52" height="24" rx="3" fill="#202834" stroke="#E6B84C" strokeWidth="2.5" />
          <g transform="rotate(-14 96 92)">
            <rect x="64" y="76" width="84" height="22" rx="4" fill="#9E6A43" stroke="#EFECE4" strokeWidth="2" />
            <rect x="142" y="73" width="12" height="28" rx="2" fill="#E6B84C" />
          </g>
          <g className="svg-steam">
            <ellipse cx="184" cy="64" rx="13" ry="9" fill="#C9985A" stroke="#11151B" strokeWidth="2" />
            <circle cx="164" cy="70" r="5" fill="#E6B84C" />
          </g>
        </g>
      );

    case 'physics-assembler':
      return (
        <g>
          <rect x="76" y="42" width="88" height="80" rx="6" fill="#202834" stroke="#E6B84C" strokeWidth="3" />
          <circle cx="120" cy="82" r="26" fill="#11151B" stroke="#58B8B0" strokeWidth="2.5" className="svg-pulse" />
          <g className="svg-spin">
            <polygon points="120,62 126,76 140,82 126,88 120,102 114,88 100,82 114,76" fill="#EFECE4" />
          </g>
          <rect x="102" y="28" width="36" height="12" rx="2" fill="#E6B84C" />
        </g>
      );

    case 'portable-engine':
      return (
        <g>
          <rect x="58" y="54" width="96" height="62" rx="6" fill="#202834" stroke="#E6B84C" strokeWidth="3" />
          <rect x="70" y="38" width="24" height="18" rx="3" fill="#9E6A43" stroke="#EFECE4" strokeWidth="1.5" />
          <rect x="116" y="38" width="24" height="18" rx="3" fill="#9E6A43" stroke="#EFECE4" strokeWidth="1.5" />
          <g className="svg-spin-fast">
            <circle cx="168" cy="85" r="20" fill="none" stroke="#E6B84C" strokeWidth="5" strokeDasharray="9 5" />
            <circle cx="168" cy="85" r="8" fill="#EFECE4" />
          </g>
          <rect x="74" y="72" width="58" height="24" rx="3" fill="#11151B" stroke="#58B8B0" strokeWidth="2" />
        </g>
      );

    case 'swivel-bearing':
      return (
        <g>
          <rect x="86" y="102" width="68" height="26" rx="4" fill="#202834" stroke="#E6B84C" strokeWidth="2.5" />
          <rect x="110" y="72" width="20" height="32" fill="#9AA5B4" />
          <g className="svg-spin">
            <rect x="74" y="48" width="92" height="24" rx="4" fill="#E6B84C" stroke="#EFECE4" strokeWidth="2" />
            <circle cx="120" cy="60" r="6" fill="#11151B" />
          </g>
        </g>
      );

    case 'torsion-spring':
      return (
        <g>
          <rect x="44" y="68" width="24" height="28" rx="3" fill="#E6B84C" />
          <rect x="172" y="68" width="24" height="28" rx="3" fill="#E6B84C" />
          <path
            d="M68 82 L82 54 L96 110 L110 54 L124 110 L138 54 L152 110 L166 82 L172 82"
            fill="none"
            stroke="#58B8B0"
            strokeWidth="5"
            strokeLinejoin="round"
            className="svg-bob"
          />
        </g>
      );

    case 'steering-wheel':
      return (
        <g className="svg-spin">
          <circle cx="120" cy="82" r="44" fill="none" stroke="#9E6A43" strokeWidth="10" />
          <circle cx="120" cy="82" r="44" fill="none" stroke="#E6B84C" strokeWidth="2" />
          <line x1="120" y1="30" x2="120" y2="134" stroke="#E6B84C" strokeWidth="5" />
          <line x1="68" y1="82" x2="172" y2="82" stroke="#E6B84C" strokeWidth="5" />
          <line x1="84" y1="46" x2="156" y2="118" stroke="#E6B84C" strokeWidth="4" />
          <line x1="156" y1="46" x2="84" y2="118" stroke="#E6B84C" strokeWidth="4" />
          <circle cx="120" cy="82" r="13" fill="#58B8B0" stroke="#EFECE4" strokeWidth="2" />
        </g>
      );

    case 'throttle-lever':
      return (
        <g>
          <path d="M68 122 A52 52 0 0 1 172 122 Z" fill="#202834" stroke="#E6B84C" strokeWidth="2.5" />
          <line x1="120" y1="120" x2="152" y2="48" stroke="#EFECE4" strokeWidth="7" strokeLinecap="round" className="svg-bob" />
          <rect x="138" y="38" width="28" height="14" rx="5" fill="#E6B84C" stroke="#11151B" strokeWidth="2" className="svg-bob" />
          <circle cx="120" cy="120" r="10" fill="#58B8B0" />
        </g>
      );

    case 'contraption-diagram':
      return (
        <g>
          <rect x="52" y="34" width="136" height="96" rx="4" fill="#182B38" stroke="#E6B84C" strokeWidth="3" />
          <path d="M74 84 L120 56 L166 84 L120 108 Z" fill="none" stroke="#EFECE4" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="120" cy="70" r="7" fill="#58B8B0" className="svg-pulse" />
          <circle cx="120" cy="92" r="7" fill="#E6B84C" />
          <line x1="120" y1="46" x2="120" y2="118" stroke="#E6B84C" strokeWidth="1.5" opacity="0.6" />
        </g>
      );

    case 'honey-glue':
      return (
        <g className="svg-bob">
          <rect x="88" y="48" width="64" height="78" rx="12" fill="#E6B84C" stroke="#EFECE4" strokeWidth="2.5" />
          <rect x="102" y="32" width="36" height="18" rx="3" fill="#9C7522" stroke="#11151B" strokeWidth="2" />
          <path d="M90 74 Q105 90 120 74 Q135 90 150 74" fill="none" stroke="#FFF4D1" strokeWidth="4" />
          <circle cx="120" cy="100" r="10" fill="#11151B" opacity="0.22" />
        </g>
      );

    case 'docking-connector':
      return (
        <g>
          <rect x="44" y="54" width="52" height="56" rx="4" fill="#202834" stroke="#E6B84C" strokeWidth="3" />
          <rect x="144" y="54" width="52" height="56" rx="4" fill="#202834" stroke="#E6B84C" strokeWidth="3" />
          <path d="M98 70 L142 70 M98 94 L142 94" stroke="#58B8B0" strokeWidth="4" strokeDasharray="6 4" className="svg-pulse" />
          <circle cx="120" cy="82" r="10" fill="#5CC47E" className="svg-pulse" />
        </g>
      );

    case 'analog-clutch':
      return (
        <g>
          <line x1="40" y1="82" x2="200" y2="82" stroke="#9AA5B4" strokeWidth="8" />
          <rect x="82" y="48" width="76" height="68" rx="6" fill="#202834" stroke="#E6B84C" strokeWidth="3" />
          <rect x="94" y="64" width="52" height="12" rx="2" fill="#11151B" />
          <rect x="94" y="64" width="34" height="12" rx="2" fill="#58B8B0" className="svg-pulse" />
          <rect x="94" y="86" width="52" height="16" rx="2" fill="#E6B84C" />
        </g>
      );

    case 'nameplate':
      return (
        <g>
          <rect x="44" y="52" width="152" height="60" rx="5" fill="#E6B84C" stroke="#EFECE4" strokeWidth="2.5" />
          <rect x="52" y="60" width="136" height="44" rx="2" fill="#181E27" />
          <text x="120" y="88" textAnchor="middle" fill="#EFECE4" fontSize="16" fontWeight="800" fontFamily="monospace">
            S.S. SKYDUCK
          </text>
          <circle cx="56" cy="64" r="2.5" fill="#E6B84C" />
          <circle cx="184" cy="64" r="2.5" fill="#E6B84C" />
          <circle cx="56" cy="100" r="2.5" fill="#E6B84C" />
          <circle cx="184" cy="100" r="2.5" fill="#E6B84C" />
        </g>
      );

    case 'altitude-sensor':
    case 'velocity-sensor':
    case 'gimbal-sensor':
    case 'optical-sensor':
    case 'aeronautics-compass':
      return (
        <g>
          <circle cx="120" cy="82" r="46" fill="#181E27" stroke="#E6B84C" strokeWidth="3.5" />
          <circle cx="120" cy="82" r="36" fill="#11151B" stroke="#58B8B0" strokeWidth="1.5" strokeDasharray="4 4" />
          {key === 'optical-sensor' ? (
            <g className="svg-pulse">
              <circle cx="120" cy="82" r="16" fill="#58B8B0" />
              <circle cx="120" cy="82" r="7" fill="#EFECE4" />
            </g>
          ) : (
            <g className={key === 'aeronautics-compass' ? 'svg-spin' : 'svg-bob'}>
              <polygon points="120,44 128,82 120,90 112,82" fill="#E6B84C" />
              <polygon points="120,120 126,82 120,74 114,82" fill="#EFECE4" />
            </g>
          )}
          <circle cx="120" cy="82" r="5" fill="#58B8B0" />
        </g>
      );

    case 'redstone-inductor':
    case 'redstone-accumulator':
    case 'modulating-linked-controller':
      return (
        <g>
          <rect x="54" y="44" width="132" height="76" rx="6" fill="#202834" stroke="#E6B84C" strokeWidth="2.5" />
          <path
            d="M70 96 Q90 56 110 82 T150 68 T170 90"
            fill="none"
            stroke="#F06A6A"
            strokeWidth="4"
            strokeLinecap="round"
            className="svg-pulse"
          />
          <circle cx="84" cy="58" r="5" fill="#58B8B0" />
          <circle cx="102" cy="58" r="5" fill="#EFECE4" />
          <circle cx="156" cy="58" r="6" fill="#E6B84C" className="svg-pulse" />
        </g>
      );

    case 'wheel-mount':
    case 'offroad-tires':
      return (
        <g>
          <rect x="46" y="70" width="44" height="24" rx="3" fill="#E6B84C" />
          <g className="svg-spin">
            <circle cx="136" cy="82" r="44" fill="#181E27" stroke="#EFECE4" strokeWidth="4" strokeDasharray="12 6" />
            <circle cx="136" cy="82" r="26" fill="#2B3544" stroke="#E6B84C" strokeWidth="3" />
            <circle cx="136" cy="82" r="9" fill="#58B8B0" />
          </g>
        </g>
      );

    case 'borehead-bearing':
    case 'rockcutting-wheel':
      return (
        <g>
          <g className="svg-spin-fast">
            <circle cx="120" cy="82" r="44" fill="#2B3544" stroke="#E6B84C" strokeWidth="9" strokeDasharray="10 8" />
            <circle cx="120" cy="82" r="24" fill="#58B8B0" stroke="#11151B" strokeWidth="3" />
            <line x1="90" y1="82" x2="150" y2="82" stroke="#11151B" strokeWidth="4" />
            <line x1="120" y1="52" x2="120" y2="112" stroke="#11151B" strokeWidth="4" />
          </g>
          <circle cx="120" cy="82" r="8" fill="#EFECE4" />
        </g>
      );

    case 'ez-iron-farm':
      return (
        <g>
          <rect x="28" y="96" width="184" height="16" rx="8" fill="#202834" stroke="#E6B84C" strokeWidth="2" />
          <g className="svg-belt">
            <rect x="46" y="84" width="16" height="12" fill="#8A96A6" />
            <rect x="94" y="84" width="16" height="12" fill="#637183" />
            <rect x="148" y="84" width="14" height="12" fill="#EFECE4" />
          </g>
          <rect x="34" y="42" width="38" height="36" rx="4" fill="#58B8B0" opacity="0.85" />
          <rect x="100" y="34" width="38" height="44" rx="4" fill="#E6B84C" stroke="#EFECE4" strokeWidth="2" />
          <circle cx="119" cy="56" r="12" fill="#11151B" className="svg-spin-fast" />
          <rect x="164" y="54" width="40" height="36" rx="4" fill="#5CC47E" stroke="#EFECE4" strokeWidth="2" />
        </g>
      );

    case 'ez-andesite-farm':
      return (
        <g>
          <rect x="74" y="86" width="92" height="38" rx="4" fill="#2B3544" stroke="#E6B84C" strokeWidth="2.5" />
          <g className="svg-bob">
            <rect x="108" y="30" width="24" height="42" fill="#8A96A6" stroke="#EFECE4" strokeWidth="2" />
            <rect x="90" y="68" width="60" height="12" fill="#E6B84C" />
          </g>
          <circle cx="52" cy="96" r="16" fill="none" stroke="#5CC47E" strokeWidth="5" strokeDasharray="8 5" className="svg-spin" />
          <circle cx="188" cy="96" r="16" fill="none" stroke="#5CC47E" strokeWidth="5" strokeDasharray="8 5" className="svg-spin-rev" />
        </g>
      );

    case 'ez-brass-farm':
      return (
        <g>
          <rect x="84" y="106" width="72" height="28" rx="4" fill="#202834" stroke="#E6963B" strokeWidth="2.5" />
          <path d="M120 92 C132 102 132 110 120 116 C108 110 108 102 120 92 Z" fill="#E6963B" className="svg-flame" />
          <rect x="78" y="68" width="84" height="34" rx="4" fill="#323D4E" stroke="#E6B84C" strokeWidth="2.5" />
          <g className="svg-spin-fast">
            <rect x="115" y="26" width="10" height="44" fill="#E6B84C" />
            <rect x="98" y="58" width="44" height="8" rx="2" fill="#EFECE4" />
          </g>
          <circle cx="96" cy="84" r="6" fill="#C47D4E" />
          <circle cx="144" cy="84" r="6" fill="#58B8B0" />
          <rect x="110" y="79" width="20" height="10" rx="2" fill="#E6B84C" />
        </g>
      );

    case 'basic-airship-build':
      return (
        <g className="svg-bob">
          <ellipse cx="120" cy="52" rx="68" ry="30" fill="#EFECE4" stroke="#2B3544" strokeWidth="3" />
          <path d="M55 52 Q120 40 185 52 Q120 64 55 52 Z" fill="#E6B84C" />
          <line x1="88" y1="80" x2="94" y2="102" stroke="#E6B84C" strokeWidth="2.5" />
          <line x1="152" y1="80" x2="146" y2="102" stroke="#E6B84C" strokeWidth="2.5" />
          <polygon points="78,102 162,102 148,126 92,126" fill="#8E603A" stroke="#E6B84C" strokeWidth="2.5" />
          <g className="svg-spin-fast">
            <rect x="166" y="96" width="6" height="28" rx="3" fill="#58B8B0" />
          </g>
          <circle cx="120" cy="96" r="6" fill="#E6963B" className="svg-flame" />
        </g>
      );

    case 'basic-car-build':
      return (
        <g>
          <rect x="46" y="72" width="148" height="32" rx="6" fill="#8E603A" stroke="#E6B84C" strokeWidth="3" />
          <rect x="86" y="50" width="58" height="24" rx="4" fill="#202834" stroke="#EFECE4" strokeWidth="2" />
          <circle cx="80" cy="108" r="22" fill="#181E27" stroke="#EFECE4" strokeWidth="4" strokeDasharray="10 5" className="svg-spin" />
          <circle cx="160" cy="108" r="22" fill="#181E27" stroke="#EFECE4" strokeWidth="4" strokeDasharray="10 5" className="svg-spin" />
          <circle cx="80" cy="108" r="8" fill="#E6B84C" />
          <circle cx="160" cy="108" r="8" fill="#E6B84C" />
          <circle cx="188" cy="84" r="5" fill="#58B8B0" className="svg-pulse" />
        </g>
      );

    default:
      return (
        <g>
          <g className="svg-spin">
            <circle cx="120" cy="82" r="36" fill="none" stroke={accent} strokeWidth="8" strokeDasharray="12 8" />
            <circle cx="120" cy="82" r="18" fill="#202834" stroke="#E6B84C" strokeWidth="3" />
          </g>
          <circle cx="120" cy="82" r="6" fill="#EFECE4" />
        </g>
      );
  }
}

export const ContraptionDiagram = memo(function ContraptionDiagram({
  visualKey,
  category = 'FLIGHT',
  mediaUrl,
  alt,
  className = '',
  animate = true,
}: ContraptionDiagramProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [mediaUrl]);

  const accent = ACCENT_BY_CATEGORY[category] ?? '#E6B84C';
  const safeUrl = isSafeMediaUrl(mediaUrl) ? mediaUrl.trim() : null;

  if (safeUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#11151B] ${className}`}>
        <img
          src={safeUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#11151B] ${
        animate ? '' : 'diagram-idle'
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 164"
        className="h-full w-full max-w-[300px]"
        role="img"
        aria-label={alt}
      >
        <line x1="120" y1="8" x2="120" y2="156" stroke="#2B3544" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="12" y1="82" x2="228" y2="82" stroke="#2B3544" strokeWidth="1" strokeDasharray="3 5" />
        <rect x="10" y="10" width="220" height="144" fill="none" stroke="#2B3544" strokeWidth="1" opacity="0.7" />
        {renderDiagramBody(visualKey, accent)}
      </svg>
    </div>
  );
});
