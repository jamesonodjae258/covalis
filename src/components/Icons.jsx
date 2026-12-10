import React from 'react';

export function CovalisWordmark({ compact = false, className = '' }) {
  return (
    <svg
      className={className}
      width={compact ? 88 : 112}
      height={compact ? 22 : 28}
      viewBox="0 0 180 44"
      fill="none"
      aria-label="Covalis Pharmaceuticals"
    >
      {/* Geometric clinical star / cross inside ring */}
      <circle cx="14" cy="18" r="10.5" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M14 10.5V25.5M6.5 18H21.5M8.8 12.8L19.2 23.2M19.2 12.8L8.8 23.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="23.5"
        fill="currentColor"
        fontFamily="Figtree, sans-serif"
        fontWeight="700"
        fontSize="19"
        letterSpacing="0.06em"
      >
        COVALIS
      </text>
      <text
        x="33"
        y="36"
        fill="currentColor"
        fillOpacity="0.78"
        fontFamily="Fragment Mono, monospace"
        fontSize="7.4"
        letterSpacing="0.22em"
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
    'harbour-fresh': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <path
          d="M12 24C12 16 18 10 26 10C26 18 20 24 12 24Z"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <text x="36" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          HarbourFresh
        </text>
      </svg>
    ),
    'meridian-market': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <rect x="8" y="8" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M12 22L17 12L22 22" stroke="currentColor" strokeWidth="2" />
        <text x="34" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.04em">
          MERIDIAN
        </text>
      </svg>
    ),
    'northstar-grocer': (
      <svg width="145" height="34" viewBox="0 0 145 34" fill="none">
        <path d="M18 6L21 15L30 18L21 21L18 30L15 21L6 18L15 15L18 6Z" fill="currentColor" />
        <text x="38" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.08em">
          NORTHSTAR
        </text>
      </svg>
    ),
    'southern-coop': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <circle cx="17" cy="17" r="9" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="17" cy="17" r="3.5" fill="currentColor" />
        <text x="34" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="14.5">
          Southern Co-op
        </text>
      </svg>
    ),
    'pantry-group': (
      <svg width="140" height="34" viewBox="0 0 140 34" fill="none">
        <rect x="10" y="9" width="7" height="16" fill="currentColor" />
        <rect x="20" y="9" width="7" height="16" stroke="currentColor" strokeWidth="2" />
        <text x="36" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.06em">
          PANTRY
        </text>
      </svg>
    ),
    'pacific-direct': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <path d="M8 20C14 12 22 12 28 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M8 25C14 17 22 17 28 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <text x="36" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="600" fontSize="14.5">
          Pacific Direct
        </text>
      </svg>
    ),
    'metro-pharmacy': (
      <svg width="150" height="34" viewBox="0 0 150 34" fill="none">
        <path d="M17 9V25M9 17H25" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" />
        <text x="34" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.03em">
          METRO CARE
        </text>
      </svg>
    ),
    'express-lane': (
      <svg width="145" height="34" viewBox="0 0 145 34" fill="none">
        <path d="M9 12H25L21 22H9V12Z" stroke="currentColor" strokeWidth="2.2" />
        <text x="33" y="22" fill="currentColor" fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.05em">
          EXPRESS 24
        </text>
      </svg>
    ),
  };

  return marks[id] || null;
}
