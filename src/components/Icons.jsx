import React from 'react';

export function CovalisWordmark({ compact = false, className = '' }) {
  return (
    <svg
      className={className}
      width={compact ? 142 : 176}
      height={compact ? 35 : 44}
      viewBox="0 0 192 46"
      fill="none"
      aria-label="Covalis Pharmaceuticals"
    >
      {/* Geometric clinical star / cross inside ring */}
      <circle cx="16" cy="21" r="12" stroke="currentColor" strokeWidth="2.3" />
      <path
        d="M16 12.2V29.8M7.2 21H24.8M9.9 14.9L22.1 27.1M22.1 14.9L9.9 27.1"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <text
        x="36"
        y="26"
        fill="currentColor"
        fontFamily="Figtree, sans-serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="0.06em"
      >
        COVALIS
      </text>
      <text
        x="37"
        y="39.5"
        fill="currentColor"
        fillOpacity="0.82"
        fontFamily="Fragment Mono, monospace"
        fontSize="8.2"
        letterSpacing="0.21em"
      >
        PHARMACEUTICALS
      </text>
    </svg>
  );
}

export function GiantRevealWordmark() {
  return (
    <svg
      viewBox="0 0 1200 185"
      fill="none"
      className="reveal-wordmark"
      aria-label="COVALIS"
    >
      <text
        x="0"
        y="162"
        fill="currentColor"
        fontFamily="Figtree, sans-serif"
        fontWeight="600"
        fontSize="208"
        letterSpacing="-0.045em"
      >
        COVALIS
      </text>
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13.5 8H2.5M2.5 8L7 3.5M2.5 8L7 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ size = 15, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 2.5V13.5M2.5 8H13.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GridDotsIcon() {
  const pts = [3, 8, 13];
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {pts.map((y) =>
        pts.map((x) => (
          <rect
            key={`${x}-${y}`}
            x={x - 1.1}
            y={y - 1.1}
            width="2.2"
            height="2.2"
            rx="0.4"
            fill="currentColor"
          />
        ))
      )}
    </svg>
  );
}

export function PartnerMark({ id }) {
  const marks = {
    'veridian-rx': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <path
          d="M12 24C12 16 18 10 26 10C26 18 20 24 12 24Z"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <text x="36" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          Veridian Rx
        </text>
      </svg>
    ),
    'claro-health': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <rect x="8" y="8" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M12 22L17 12L22 22" stroke="currentColor" strokeWidth="2" />
        <text x="34" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.04em">
          CLARO
        </text>
      </svg>
    ),
    'alder-care': (
      <svg width="145" height="34" viewBox="0 0 145 34" fill="none">
        <path d="M18 6L21 15L30 18L21 21L18 30L15 21L6 18L15 15L18 6Z" fill="currentColor" />
        <text x="38" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.06em">
          ALDER CARE
        </text>
      </svg>
    ),
    'crestline-rx': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <circle cx="17" cy="17" r="9" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="17" cy="17" r="3.5" fill="currentColor" />
        <text x="34" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="14.5" letterSpacing="0.04em">
          CRESTLINE
        </text>
      </svg>
    ),
    'beacon-health': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <rect x="10" y="9" width="7" height="16" fill="currentColor" />
        <rect x="20" y="9" width="7" height="16" stroke="currentColor" strokeWidth="2" />
        <text x="36" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.04em">
          BEACON
        </text>
      </svg>
    ),
    'solaris-med': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <path d="M8 20C14 12 22 12 28 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M8 25C14 17 22 17 28 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <text x="36" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="600" fontSize="14.5">
          Solaris Med
        </text>
      </svg>
    ),
    'kestrel-care': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <path d="M17 9V25M9 17H25" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" />
        <text x="34" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.03em">
          KESTREL
        </text>
      </svg>
    ),
    'vanguard-rx': (
      <svg width="145" height="34" viewBox="0 0 145 34" fill="none">
        <path d="M9 12H25L21 22H9V12Z" stroke="currentColor" strokeWidth="2.2" />
        <text x="33" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.05em">
          VANGUARD
        </text>
      </svg>
    ),
  };

  return marks[id] || null;
}
