import { ArrowLeft } from 'lucide-react';

interface BackToHomeProps {
  onClick: () => void;
  label?: string;
}

export default function BackToHome({ onClick, label = 'Home' }: BackToHomeProps) {
  return (
    <div
      style={{
        position: 'sticky',
        top: '121px',
        zIndex: 40,
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        padding: '0 24px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <button
        onClick={onClick}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '12px',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          color: '#333',
          fontFamily: 'inherit',
          fontWeight: 500,
          padding: '0',
          opacity: 0.85,
          transition: 'opacity 0.2s, gap 0.2s',
        }}
        onMouseEnter={e => {
          const btn = e.currentTarget as HTMLButtonElement;
          btn.style.opacity = '1';
          btn.style.gap = '8px';
        }}
        onMouseLeave={e => {
          const btn = e.currentTarget as HTMLButtonElement;
          btn.style.opacity = '0.85';
          btn.style.gap = '6px';
        }}
      >
        <ArrowLeft size={14} strokeWidth={2.5} />
        {label}
      </button>
    </div>
  );
}
