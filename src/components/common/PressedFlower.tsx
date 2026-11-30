import type { CSSProperties } from 'react';

type FlowerVariant = 'sprig' | 'bloom' | 'branch' | 'flourish';

interface PressedFlowerProps {
  variant?: FlowerVariant;
  className?: string;
  style?: CSSProperties;
  opacity?: number;
}

export function PressedFlower({
  variant = 'sprig',
  className = '',
  style,
  opacity = 0.6,
}: PressedFlowerProps) {
  const common = {
    className: `pressed-flower pressed-flower--${variant} ${className}`.trim(),
    style: { opacity, ...style },
    'aria-hidden': true as const,
    focusable: 'false' as const,
  };

  if (variant === 'flourish') {
    return (
      <svg {...common} viewBox="0 0 260 44" fill="none">
        <path
          d="M4 22h82c8 0 13-4 17-9 2-3 5-4 8-1 4 4 0 9-4 12-6 4-13 6-21 6H4"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M256 22h-82c-8 0-13-4-17-9-2-3-5-4-8-1-4 4 0 9 4 12 6 4 13 6 21 6h82"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="130" cy="22" r="3.5" stroke="currentColor" strokeWidth="1" />
        <circle cx="121" cy="17" r="3" stroke="currentColor" strokeWidth="1" />
        <circle cx="139" cy="17" r="3" stroke="currentColor" strokeWidth="1" />
        <circle cx="121" cy="27" r="3" stroke="currentColor" strokeWidth="1" />
        <circle cx="139" cy="27" r="3" stroke="currentColor" strokeWidth="1" />
        <path d="M112 32c-5 2-8 5-9 9M148 32c5 2 8 5 9 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'bloom') {
    return (
      <svg {...common} viewBox="0 0 170 250" fill="none">
        <path
          d="M85 232c0-48 4-89 3-128 0-21-4-39-4-58"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M84 175c-18-13-31-14-43-7 12 16 27 20 43 15"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M86 155c17-12 30-12 41-5-11 15-25 19-41 14"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M84 128c-14-10-25-10-34-4 9 13 21 16 34 12"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M88 104c12-9 22-9 30-3-8 12-18 15-30 11"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="M88 65c-16-9-24-23-18-35 14 1 24 10 27 25" />
          <path d="M91 65c17-7 27-20 23-33-14 0-25 8-30 22" />
          <path d="M88 68c-9 15-7 29 3 37 11-8 15-21 10-36" />
          <path d="M85 66c-20 2-32 11-33 25 14 7 28 1 38-11" />
          <path d="M91 66c20 2 32 12 32 26-15 6-28 0-37-13" />
        </g>
        <circle cx="88" cy="69" r="5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M70 97c9 1 16 5 20 12M108 94c-8 2-14 7-17 14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'branch') {
    return (
      <svg {...common} viewBox="0 0 200 250" fill="none">
        <path
          d="M33 232c29-34 50-71 67-111 14-33 25-63 39-92"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <g stroke="currentColor" strokeWidth="1.1">
          <path d="M63 190c-18-3-30-11-36-24 15-7 29-4 41 9" />
          <path d="M84 148c-17-5-27-15-30-29 16-4 29 1 38 15" />
          <path d="M103 109c-15-7-23-18-23-32 16-1 27 6 33 21" />
          <path d="M123 73c-12-9-17-21-13-33 15 3 24 12 27 26" />
          <path d="M70 184c16-4 28-13 35-27-15-6-29-1-40 12" />
          <path d="M92 143c16-2 29-10 38-24-15-8-30-4-43 8" />
          <path d="M111 103c17 0 31-7 41-20-14-9-30-7-44 4" />
        </g>
        <g stroke="currentColor" strokeWidth="1">
          <circle cx="122" cy="47" r="9" />
          <circle cx="133" cy="40" r="7" />
          <circle cx="115" cy="37" r="6" />
          <circle cx="130" cy="56" r="6" />
          <path d="M122 47c-2 8-1 14 3 20M128 44c6 5 9 11 9 18" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg {...common} viewBox="0 0 160 250" fill="none">
      <path
        d="M80 236c0-58 2-108 0-159-1-19-3-35-3-50"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M80 196c-20-14-35-15-48-7 13 18 30 22 48 16" />
        <path d="M80 169c20-14 36-15 49-7-13 18-30 22-49 16" />
        <path d="M80 141c-18-12-32-13-43-6 11 16 26 20 43 14" />
        <path d="M80 116c18-12 32-13 44-6-11 16-27 20-44 14" />
        <path d="M80 90c-15-10-26-11-36-5 9 14 21 17 36 12" />
        <path d="M80 67c15-10 26-11 36-5-9 14-21 17-36 12" />
        <path d="M78 55c-7-15-5-28 5-37 10 9 12 22 4 37" />
        <path d="M83 55c8-15 19-22 31-21 0 13-8 23-22 29" />
        <path d="M77 55c-13-8-24-8-33 0 7 11 18 15 31 12" />
      </g>
      <circle cx="80" cy="56" r="4.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
