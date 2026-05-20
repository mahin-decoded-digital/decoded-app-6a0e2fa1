import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        background: 'var(--ink)',
        minHeight: '100vh',
        fontFamily: 'var(--font-brand)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar />

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 24px',
          position: 'relative',
        }}
      >
        {/* Grid bg */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(61,214,245,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(61,214,245,0.03) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }}
        />

        <div style={{ textAlign: 'center', position: 'relative' }}>
          {/* 404 display */}
          <div
            style={{
              fontSize: 'clamp(80px, 15vw, 140px)',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)',
              lineHeight: 1,
              letterSpacing: '-0.05em',
              background: 'linear-gradient(135deg, rgba(61,214,245,0.15), rgba(139,92,246,0.1))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: 8,
            }}
          >
            404
          </div>

          {/* Accent line */}
          <div
            style={{
              width: 60,
              height: 2,
              background: 'linear-gradient(90deg, var(--neon-blue), var(--neon-violet))',
              margin: '0 auto 24px',
              borderRadius: 1,
              boxShadow: '0 0 12px rgba(61,214,245,0.3)',
            }}
          />

          <h1
            style={{
              margin: '0 0 12px',
              fontSize: 28,
              fontWeight: 700,
              color: '#e2e8f0',
              letterSpacing: '-0.03em',
            }}
          >
            This space doesn't exist yet
          </h1>
          <p
            style={{
              margin: '0 0 36px',
              fontSize: 15,
              color: 'rgba(148,163,184,0.55)',
              lineHeight: 1.65,
              maxWidth: 400,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            The page you're looking for hasn't been built. Let's head back to somewhere real.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '12px 28px',
                borderRadius: 6,
                border: 'none',
                background: 'var(--neon-blue)',
                color: '#060810',
                fontSize: 14,
                fontWeight: 700,
                fontFamily: 'var(--font-brand)',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(61,214,245,0.3)',
              }}
            >
              Back to Home
            </button>
            <button
              onClick={() => navigate('/projects')}
              style={{
                padding: '12px 28px',
                borderRadius: 6,
                border: '1px solid var(--ink-border)',
                background: 'transparent',
                color: 'rgba(148,163,184,0.7)',
                fontSize: 14,
                fontFamily: 'var(--font-brand)',
                cursor: 'pointer',
              }}
            >
              View Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}