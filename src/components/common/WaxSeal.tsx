import type { CSSProperties } from 'react';

interface WaxSealProps {
  letter?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'rose' | 'gold' | 'lavender';
  className?: string;
  label?: string;
  style?: CSSProperties;
}

export function WaxSeal({
  letter = 'S',
  size = 'md',
  tone = 'rose',
  className = '',
  label,
  style,
}: WaxSealProps) {
  return (
    <span
      className={`wax-seal wax-seal--${tone} wax-seal--${size} ${className}`.trim()}
      role="img"
      aria-label={label ?? `Wax seal with the letter ${letter}`}
      style={style}
    >
      <span className="wax-seal__rim" aria-hidden="true" />
      <span className="wax-seal__letter" aria-hidden="true">
        {letter}
      </span>
    </span>
  );
}
