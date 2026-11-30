import type { ReactNode } from 'react';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  icon,
  align = 'center',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading section-heading--${align} section-heading--${tone} ${className}`.trim()}
    >
      <span className="section-heading__eyebrow">
        <span className="section-heading__icon" aria-hidden="true">
          {icon ?? '✦'}
        </span>
        <span>{label}</span>
      </span>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      <span className="section-heading__ornament" aria-hidden="true">
        <span className="section-heading__ornament-line" />
        <span className="section-heading__ornament-flower">❀</span>
        <span className="section-heading__ornament-line" />
      </span>
    </header>
  );
}
