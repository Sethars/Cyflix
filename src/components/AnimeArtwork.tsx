import { useState } from 'react';

interface Props {
  src: string;
  title: string;
  variant?: 'poster' | 'backdrop';
  className?: string;
  showFallbackTitle?: boolean;
}

export default function AnimeArtwork({ src, title, variant = 'poster', className = '', showFallbackTitle = true }: Props) {
  const [failed, setFailed] = useState(false);
  const wide = variant === 'backdrop';

  if (src && !failed) {
    return <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
  }

  const seed = [...title].reduce((s, c) => s + c.charCodeAt(0), 0);
  const w = wide ? 800 : 300;
  const h = wide ? 450 : 450;
  const id = `g${seed}${variant}`;
  const cx = 40 + (seed % 50);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={title} className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF6B9D" />
          <stop offset="55%" stopColor="#FA4684" />
          <stop offset="100%" stopColor="#2A0F25" />
        </linearGradient>
        <radialGradient id={`${id}r`}>
          <stop offset="0%" stopColor="#fff" stopOpacity=".35" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
      <circle cx={(w * cx) / 100} cy={h * 0.32} r={h * 0.28} fill={`url(#${id}r)`} />
      <circle cx={(w * cx) / 100} cy={h * 0.32} r={h * 0.11} fill="#fff" opacity=".22" />
      <path d={`M0 ${h * 0.78} Q ${w * 0.3} ${h * 0.6} ${w * 0.55} ${h * 0.76} T ${w} ${h * 0.7} V ${h} H0 Z`} fill="#0A0A0E" opacity=".55" />
      {!wide && showFallbackTitle && (
        <text x="50%" y={h * 0.9} textAnchor="middle" fill="#F7F7F7" fontSize="22" fontWeight="700" fontFamily="sans-serif">
          {title.length > 20 ? `${title.slice(0, 19)}…` : title}
        </text>
      )}
    </svg>
  );
}
