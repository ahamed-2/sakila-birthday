import type { CSSProperties } from 'react';

type WashiVariant = 'rose' | 'lavender' | 'sage' | 'cream' | 'stripe' | 'dots';
type WashiPosition =
  | 'top-center'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'custom';

interface WashiTapeProps {
  variant?: WashiVariant;
  position?: WashiPosition;
  className?: string;
  style?: CSSProperties;
  width?: number | string;
}

export function WashiTape({
  variant = 'rose',
  position = 'top-center',
  className = '',
  style = {},
  width,
}: WashiTapeProps) {
  return (
    <span
      className={`washi washi--${variant} washi--${position} ${className}`.trim()}
      style={{ ...(width ? { width } : {}), ...style }}
      aria-hidden="true"
    />
  );
}
