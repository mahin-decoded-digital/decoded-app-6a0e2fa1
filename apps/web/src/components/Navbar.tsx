import { Link, NavLink, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Projects', to: '/projects' },
  { label: 'How It Works', to: '/#how' },
  { label: 'VR Experience', to: '/#vr' },
];

export function Navbar() {
  const navigate = useNavigate();
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(6,8,16,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(61,214,245,0.06)',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 32,
        }}
      >
        {/* Wordmark */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          {/* Logo mark */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="0" y="0" width="12" height="12" rx="2" fill="#3dd6f5" opacity="0.9" />
            <rect x="16" y="0" width="12" height="12" rx="2" fill="#8b5cf6" opacity="0.7" />
            <rect x="0" y="16" width="12" height="12" rx="2" fill="#8b5cf6" opacity="0.5" />
            <rect x="16" y="16" width="12" height="12" rx="2" fill="#3dd6f5" opacity="0.3" />
          </svg>
          <span
            style={{
              fontFamily: 'var(--font-brand)',
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: '-0.02em',
              color: '#fff',
            }}
          >
            ArchVR
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'var(--neon-blue)',
              background: 'rgba(61,214,245,0.08)',
              border: '1px solid rgba(61,214,245,0.2)',
              padding: '2px 6px',
              borderRadius: 4,
            }}
          >
            BETA
          </span>
        </Link>

        {/* Nav links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            flex: 1,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                padding: '6px 14px',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                fontFamily: 'var(--font-brand)',
                textDecoration: 'none',
                color: isActive ? '#fff' : 'rgba(148,163,184,0.8)',
                background: isActive ? 'rgba(255,255,255,0.06)' : 'transparent',
                transition: 'all 0.15s',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('/projects/new')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 20px',
            borderRadius: 6,
            background: 'var(--neon-blue)',
            color: '#060810',
            fontFamily: 'var(--font-brand)',
            fontWeight: 700,
            fontSize: 13,
            border: 'none',
            cursor: 'pointer',
            letterSpacing: '0.01em',
            flexShrink: 0,
            boxShadow: '0 0 20px rgba(61,214,245,0.3)',
            transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 32px rgba(61,214,245,0.5)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(61,214,245,0.3)';
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New Project
        </button>
      </div>
    </nav>
  );
}