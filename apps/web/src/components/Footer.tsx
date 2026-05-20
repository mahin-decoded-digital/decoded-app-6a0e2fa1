import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer
      style={{
        background: 'var(--ink-deep)',
        borderTop: '1px solid var(--ink-border)',
        padding: '48px 24px 32px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                <rect x="0" y="0" width="12" height="12" rx="2" fill="#3dd6f5" opacity="0.9" />
                <rect x="16" y="0" width="12" height="12" rx="2" fill="#8b5cf6" opacity="0.7" />
                <rect x="0" y="16" width="12" height="12" rx="2" fill="#8b5cf6" opacity="0.5" />
                <rect x="16" y="16" width="12" height="12" rx="2" fill="#3dd6f5" opacity="0.3" />
              </svg>
              <span
                style={{
                  fontFamily: 'var(--font-brand)',
                  fontWeight: 700,
                  fontSize: 16,
                  color: '#fff',
                }}
              >
                ArchVR
              </span>
            </div>
            <p
              style={{
                fontSize: 13,
                color: 'rgba(148,163,184,0.6)',
                lineHeight: 1.6,
                margin: 0,
                maxWidth: 220,
              }}
            >
              Design any building, visualise every space — before a single brick is laid.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'rgba(148,163,184,0.4)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Platform
            </span>
            {['Projects', 'VR Viewer', 'Floor Planner', 'Collaboration'].map((item) => (
              <Link
                key={item}
                to="/projects"
                style={{
                  fontSize: 13,
                  color: 'rgba(148,163,184,0.65)',
                  textDecoration: 'none',
                  transition: 'color 0.15s',
                }}
              >
                {item}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'rgba(148,163,184,0.4)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Use Cases
            </span>
            {['New Builds', 'Renovations', 'Commercial', 'Residential', 'Interiors'].map((item) => (
              <span key={item} style={{ fontSize: 13, color: 'rgba(148,163,184,0.65)' }}>
                {item}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'rgba(148,163,184,0.4)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Contact
            </span>
            <span style={{ fontSize: 13, color: 'rgba(148,163,184,0.65)' }}>hello@archvr.io</span>
            <span style={{ fontSize: 13, color: 'rgba(148,163,184,0.65)' }}>Auckland, NZ</span>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--ink-border)',
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: 'rgba(148,163,184,0.35)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            © 2025 ArchVR Ltd. All rights reserved.
          </span>
          <span
            style={{
              fontSize: 11,
              color: 'rgba(61,214,245,0.4)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            v0.9.1-beta
          </span>
        </div>
      </div>
    </footer>
  );
}