import type { ReactNode } from "react";

const Illustration = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 120 70"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

/** Line illustrations on the "How we work" cards. */
export const WHY_ILLUSTRATIONS = {
  team: (
    <Illustration>
      <rect x="14" y="34" width="20" height="34" />
      <rect x="38" y="20" width="22" height="48" />
      <rect x="64" y="28" width="18" height="40" />
      <rect x="86" y="40" width="20" height="28" />
      <line x1="42" y1="28" x2="56" y2="28" />
      <line x1="42" y1="36" x2="56" y2="36" />
      <line x1="42" y1="44" x2="56" y2="44" />
      <line x1="42" y1="52" x2="56" y2="52" />
      <line x1="18" y1="44" x2="30" y2="44" />
      <line x1="18" y1="52" x2="30" y2="52" />
      <line x1="68" y1="38" x2="78" y2="38" />
      <line x1="68" y1="48" x2="78" y2="48" />
      <line x1="4" y1="68" x2="116" y2="68" />
    </Illustration>
  ),
  development: (
    <Illustration>
      <rect x="14" y="32" width="18" height="36" />
      <rect x="36" y="22" width="18" height="46" />
      <rect x="58" y="38" width="16" height="30" />
      <line x1="4" y1="68" x2="84" y2="68" />
      <circle cx="92" cy="32" r="14" />
      <line x1="92" y1="12" x2="92" y2="22" />
      <line x1="92" y1="42" x2="92" y2="52" />
      <line x1="72" y1="32" x2="82" y2="32" />
      <line x1="102" y1="32" x2="112" y2="32" />
      <circle className="pin" cx="92" cy="32" r="3" />
    </Illustration>
  ),
  ai: (
    <Illustration>
      <rect x="46" y="22" width="28" height="26" rx="3" />
      <text
        x="60"
        y="40"
        textAnchor="middle"
        fontSize="11"
        fontFamily="Manrope, sans-serif"
        fill="currentColor"
        stroke="none"
      >
        AI
      </text>
      <line x1="52" y1="22" x2="52" y2="14" />
      <line x1="60" y1="22" x2="60" y2="12" />
      <line x1="68" y1="22" x2="68" y2="14" />
      <line x1="52" y1="48" x2="52" y2="56" />
      <line x1="60" y1="48" x2="60" y2="58" />
      <line x1="68" y1="48" x2="68" y2="56" />
      <line x1="46" y1="30" x2="36" y2="30" />
      <line x1="46" y1="40" x2="36" y2="40" />
      <line x1="74" y1="30" x2="84" y2="30" />
      <line x1="74" y1="40" x2="84" y2="40" />
      <circle cx="33" cy="30" r="2" />
      <circle cx="33" cy="40" r="2" />
      <circle cx="87" cy="30" r="2" />
      <circle cx="87" cy="40" r="2" />
      <circle cx="60" cy="9" r="2" />
    </Illustration>
  ),
  regional: (
    <Illustration>
      <path d="M22 40 Q26 22 46 24 Q60 20 72 30 Q90 30 98 44 Q94 56 80 54 Q66 62 48 55 Q28 56 22 40 Z" />
      <circle className="pin" cx="50" cy="36" r="2.4" />
      <circle className="pin" cx="66" cy="42" r="2.4" />
      <circle className="pin" cx="80" cy="46" r="2.4" />
      <circle className="pin" cx="40" cy="45" r="2.4" />
    </Illustration>
  ),
  authority: (
    <Illustration>
      <polygon points="60,14 88,30 32,30" />
      <line x1="34" y1="36" x2="86" y2="36" />
      <line x1="40" y1="36" x2="40" y2="58" />
      <line x1="50" y1="36" x2="50" y2="58" />
      <line x1="60" y1="36" x2="60" y2="58" />
      <line x1="70" y1="36" x2="70" y2="58" />
      <line x1="80" y1="36" x2="80" y2="58" />
      <line x1="32" y1="58" x2="88" y2="58" />
      <line x1="26" y1="64" x2="94" y2="64" />
    </Illustration>
  ),
  developers: (
    <Illustration>
      <rect x="18" y="22" width="13" height="20" opacity=".45" />
      <rect x="90" y="18" width="13" height="24" opacity=".45" />
      <circle cx="44" cy="32" r="6" />
      <path d="M36 56 V48 a8 8 0 0 1 16 0 V56" />
      <circle cx="64" cy="28" r="6.5" />
      <path d="M55 56 V45 a9 9 0 0 1 18 0 V56" />
      <circle cx="84" cy="32" r="6" />
      <path d="M76 56 V48 a8 8 0 0 1 16 0 V56" />
      <line x1="24" y1="60" x2="100" y2="60" />
    </Illustration>
  ),
};

export type WhyIllustrationName = keyof typeof WHY_ILLUSTRATIONS;
