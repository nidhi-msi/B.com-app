import React from 'react';

/** Short, friendly course names used in chips, pills and cards. */
export const COURSE_SHORT_TITLES = {
  'BCOC-131': 'Financial Accounting',
  'BCOC-132': 'Business Org. & Mgmt.',
  'BCOC-133': 'Business Law',
  'BEVAE-181': 'Environmental Studies',
  'BCOC-134': 'Business Maths & Stats',
  'BCOC-135': 'Company Law',
  'BCOC-136': 'Income Tax',
};

export function shortCourseTitle(code, fallback = '') {
  return COURSE_SHORT_TITLES[code] || fallback;
}

/** Compact page heading (replaces the old oversized hero banners). */
export function PageHeader({ icon: Icon, eyebrow, title, highlight, subtitle, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
      <div className="min-w-0 space-y-1.5">
        {eyebrow && (
          <span className="ui-eyebrow">
            {Icon && <Icon className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />}
            <span>{eyebrow}</span>
          </span>
        )}
        <h1
          className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight"
          style={{ color: 'var(--text-main)' }}
        >
          {title}
          {highlight && (
            <>
              {' '}
              <span className="gradient-text">{highlight}</span>
            </>
          )}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex items-center gap-2 flex-wrap shrink-0">{children}</div>}
    </div>
  );
}

/** Circular progress indicator that works in every theme. */
export function ProgressRing({ value = 0, size = 56, stroke = 5, showLabel = true, labelClass = 'text-[11px]' }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * pct) / 100;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-color)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--primary-500)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      {showLabel && (
        <span
          className={`absolute inset-0 flex items-center justify-center font-extrabold ${labelClass}`}
          style={{ color: 'var(--text-main)' }}
        >
          {pct}%
        </span>
      )}
    </div>
  );
}

/** Thin progress bar (width in %, optional colour override). */
export function ProgressBar({ value = 0, color, className = '' }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`ui-progress ${className}`} role="presentation">
      <span style={{ width: `${pct}%`, backgroundColor: color || 'var(--primary-500)' }} />
    </div>
  );
}

/** Soft tinted icon tile. */
export function IconTile({ icon: Icon, tone = 'primary', className = 'w-9 h-9 rounded-xl' }) {
  const tones = {
    primary: {
      backgroundColor: 'var(--primary-light)',
      color: 'var(--text-accent)',
      borderColor: 'var(--border-color)',
    },
    emerald: {
      backgroundColor: 'rgba(16, 185, 129, 0.12)',
      color: '#10b981',
      borderColor: 'rgba(16, 185, 129, 0.28)',
    },
    amber: {
      backgroundColor: 'rgba(245, 158, 11, 0.12)',
      color: '#f59e0b',
      borderColor: 'rgba(245, 158, 11, 0.28)',
    },
    violet: {
      backgroundColor: 'rgba(139, 92, 246, 0.12)',
      color: '#8b5cf6',
      borderColor: 'rgba(139, 92, 246, 0.28)',
    },
    rose: {
      backgroundColor: 'rgba(244, 63, 94, 0.12)',
      color: '#f43f5e',
      borderColor: 'rgba(244, 63, 94, 0.28)',
    },
  };
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 border ${className}`}
      style={tones[tone] || tones.primary}
    >
      <Icon className="w-4 h-4" />
    </span>
  );
}

/** Small inline metadata chip. */
export function Chip({ children, accent = false, className = '', title }) {
  return (
    <span className={`ui-chip ${accent ? 'ui-chip-accent' : ''} ${className}`} title={title}>
      {children}
    </span>
  );
}
