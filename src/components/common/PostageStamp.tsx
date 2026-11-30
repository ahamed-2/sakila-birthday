import type { CSSProperties } from 'react';

interface PostageStampProps {
  text: string;
  subtext?: string;
  className?: string;
  tone?: 'rose' | 'lavender' | 'cream';
  style?: CSSProperties;
}

export function PostageStamp({
  text,
  subtext = '01.12.26',
  className = '',
  tone = 'rose',
  style,
}: PostageStampProps) {
  return (
    <span
      className={`postage-stamp postage-stamp--${tone} ${className}`.trim()}
      style={style}
      aria-hidden="true"
    >
      <span className="postage-stamp__inner">
        <span className="postage-stamp__top">SAKILA</span>
        <span className="postage-stamp__main">{text}</span>
        <span className="postage-stamp__bottom">{subtext}</span>
      </span>
    </span>
  );
}
