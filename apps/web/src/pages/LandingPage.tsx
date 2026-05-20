import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const HERO_IMG = 'https://images.pexels.com/photos/9409684/pexels-photo-9409684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940';
const VR_IMG = 'https://images.pexels.com/photos/7241517/pexels-photo-7241517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const SKETCH_IMG = 'https://images.pexels.com/photos/301792/pexels-photo-301792.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const PLANS_IMG = 'https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const CLIENT_IMG = 'https://images.pexels.com/photos/9052549/pexels-photo-9052549.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const INTERIOR_IMG = 'https://images.pexels.com/photos/33785406/pexels-photo-33785406.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const RENO_IMG = 'https://images.pexels.com/photos/36035073/pexels-photo-36035073.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const COLLAB_IMG = 'https://images.pexels.com/photos/8729972/pexels-photo-8729972.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const OLD_WORKFLOW = [
  {
    step: '01',
    tool: 'Google Earth / Apple Maps',
    action: 'Get a top-down satellite view of the site',
    pain: 'No depth. No context. Just a flat bird\'s-eye image.',
    color: '#f59e0b',
  },
  {
    step: '02',
    tool: 'Canva + Apple Pencil',
    action: 'Sketch a rough layout over the map image',
    pain: 'Manual, imprecise, and impossible for a client to interpret.',
    color: '#f59e0b',
  },
  {
    step: '03',
    tool: 'Your draughtsman',
    action: 'Send sketch off for accurate floor plans & renders',
    pain: 'Days of back-and-forth. Expensive. Still 2D on paper.',
    color: '#f59e0b',
  },
  {
    step: '04',
    tool: 'ChatGPT image generation',
    action: 'Feed the floor plan to generate a 3D render',
    pain: 'Inconsistent results. No client interaction. Static image.',
    color: '#f59e0b',
  },
  {
    step: '05',
    tool: 'Print & present on paper',
    action: 'Hand the client a physical rendering at a meeting',
    pain: 'Client still cannot visualise the actual space. Revisions follow.',
    color: '#ef4444',
  },
];

const NEW_WORKFLOW = [
  {
    num: '01',
    title: 'Define your building on the platform',
    desc: 'Enter address, building type, total area, and budget. The system maps it against site data — no satellite screenshot juggling.',
  },
  {
    num: '02',
    title: 'Add rooms with real dimensions',
    desc: 'Input each room\'s width, length, and height. The platform calculates floor area, volumes, and material requirements automatically — no draughtsman required for the initial layout.',
  },
  {
    num: '03',
    title: 'Generate the immersive VR walkthrough',
    desc: 'With one click, your room data becomes a full 3D environment. Any VR headset. Any device. No ChatGPT prompting, no render waiting.',
  },
  {
    num: '04',
    title: 'Present live — let clients walk through it',
    desc: 'Hand the client a headset in the room or share a link. They inhabit the space before a brick is laid. Sign-off happens in the session.',
  },
];

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: 'Any Building Type',
    desc: 'New residential builds, commercial towers, renovations, interior refits — one platform for every project type.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
    title: 'Immersive VR Walkthroughs',
    desc: 'Step inside your design before any work begins. VR eliminates the gap between drawings and lived reality.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: 'Intelligent Floor Planning',
    desc: 'Define rooms with real dimensions. Area, volume, and materials calculated automatically — no draughtsman needed for the base layout.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Client Presentations that Close',
    desc: "Share a VR walkthrough instead of a paper print. Clients approve with genuine confidence — fewer revisions, faster sign-offs.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Live Status Tracking',
    desc: 'Track every project from draft through design review, approval, and construction in one organised dashboard.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Compliance-Ready Records',
    desc: 'Structured project data and room documentation kept organised for council submissions and compliance reviews.',
  },
];

function ToolChainIcon({ label, accent }: { label: string; accent: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 12px',
        borderRadius: 6,
        background: `rgba(${accent},0.06)`,
        border: `1px solid rgba(${accent},0.18)`,
        fontSize: 11,
        fontWeight: 600,
        color: `rgb(${accent})`,
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh', fontFamily: 'var(--font-brand)' }}>
      <Navbar />

      {/* ── Hero ── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src={HERO_IMG}
            alt="Modern architectural building at night"
            crossOrigin="anonymous"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, rgba(6,8,16,0.98) 0%, rgba(6,8,16,0.7) 60%, rgba(6,8,16,0.3) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, var(--ink) 0%, transparent 40%)',
            }}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(61,214,245,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(61,214,245,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: 1200,
            margin: '0 auto',
            padding: '120px 24px 80px',
            width: '100%',
          }}
        >
          <div style={{ maxWidth: 660 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 12px',
                  borderRadius: 999,
                  background: 'rgba(61,214,245,0.08)',
                  border: '1px solid rgba(61,214,245,0.2)',
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'var(--neon-blue)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'var(--neon-blue)',
                    boxShadow: '0 0 8px var(--neon-blue)',
                    display: 'inline-block',
                  }}
                />
                VR-Powered Building Design
              </div>
            </div>

            <h1
              style={{
                margin: '0 0 20px',
                fontSize: 'clamp(34px, 5vw, 62px)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: 'rgba(226,232,240,0.97)',
              }}
            >
              Replace your entire design chain.{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #3dd6f5, #8b5cf6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Let clients walk through it before it exists.
              </span>
            </h1>

            <p
              style={{
                margin: '0 0 14px',
                fontSize: 16,
                color: 'rgba(148,163,184,0.65)',
                lineHeight: 1.7,
                maxWidth: 540,
              }}
            >
              Right now your workflow is: Google Earth → Canva sketch → draughtsman → ChatGPT render → paper printout → client can't picture it anyway.
            </p>
            <p
              style={{
                margin: '0 0 40px',
                fontSize: 16,
                color: 'rgba(148,163,184,0.65)',
                lineHeight: 1.7,
                maxWidth: 540,
              }}
            >
              ArchVR collapses that entire chain. Define the rooms, press play, hand the client a headset.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/projects/new')}
                style={{
                  padding: '14px 32px',
                  borderRadius: 7,
                  border: 'none',
                  background: 'var(--neon-blue)',
                  color: '#060810',
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: 'var(--font-brand)',
                  cursor: 'pointer',
                  boxShadow: '0 0 32px rgba(61,214,245,0.35)',
                  letterSpacing: '-0.01em',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 48px rgba(61,214,245,0.55)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 32px rgba(61,214,245,0.35)';
                }}
              >
                Start Your First Project
              </button>

              <button
                onClick={() => navigate('/projects')}
                style={{
                  padding: '14px 32px',
                  borderRadius: 7,
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.04)',
                  color: 'rgba(203,213,225,0.85)',
                  fontSize: 15,
                  fontWeight: 600,
                  fontFamily: 'var(--font-brand)',
                  cursor: 'pointer',
                  backdropFilter: 'blur(8px)',
                  transition: 'all 0.2s',
                }}
              >
                View Projects
              </button>
            </div>

            <div style={{ marginTop: 52, display: 'flex', gap: 40, flexWrap: 'wrap' }}>
              {[
                { value: '5 tools', label: 'Replaced by one platform' },
                { value: '60%', label: 'Fewer client revisions' },
                { value: 'Any', label: 'Building type supported' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: 'var(--neon-blue)',
                      letterSpacing: '-0.03em',
                      fontFamily: 'var(--font-mono)',
                      textShadow: '0 0 20px rgba(61,214,245,0.4)',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.5)', marginTop: 2 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── The Real Problem: Current Workflow ── */}
      <section
        style={{
          padding: '100px 24px',
          background: 'var(--ink-deep)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(245,158,11,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.02) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

          {/* Section label */}
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#f59e0b',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
              Your Current Workflow
            </div>
            <h2
              style={{
                margin: '0 0 16px',
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'rgba(226,232,240,0.95)',
                lineHeight: 1.2,
              }}
            >
              Five tools. Multiple people. Days of work.{' '}
              <span style={{ color: '#f59e0b' }}>Still a paper printout.</span>
            </h2>
            <p
              style={{
                margin: '0 auto',
                fontSize: 15,
                color: 'rgba(148,163,184,0.55)',
                maxWidth: 560,
                lineHeight: 1.7,
              }}
            >
              This is the exact chain most building designers and architects are still running. It is time-consuming, expensive, and ends with a client who still cannot visualise the space.
            </p>
          </div>

          {/* Workflow steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {OLD_WORKFLOW.map((step, i) => (
              <div
                key={step.step}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr auto',
                  gap: 20,
                  padding: '24px 0',
                  borderBottom: i < OLD_WORKFLOW.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    color: 'rgba(245,158,11,0.2)',
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                  }}
                >
                  {step.step}
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontFamily: 'var(--font-mono)',
                      color: '#f59e0b',
                      opacity: 0.6,
                      marginBottom: 4,
                      letterSpacing: '0.06em',
                    }}
                  >
                    {step.tool}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(226,232,240,0.85)', marginBottom: 4 }}>
                    {step.action}
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.45)', lineHeight: 1.5 }}>
                    {step.pain}
                  </div>
                </div>

                {/* Tool badges */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  {i === 0 && (
                    <>
                      <ToolChainIcon label="Google Earth" accent="245,158,11" />
                      <ToolChainIcon label="Apple Maps" accent="245,158,11" />
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <ToolChainIcon label="Canva" accent="245,158,11" />
                      <ToolChainIcon label="Apple Pencil" accent="245,158,11" />
                    </>
                  )}
                  {i === 2 && <ToolChainIcon label="Draughtsman" accent="245,158,11" />}
                  {i === 3 && <ToolChainIcon label="ChatGPT" accent="245,158,11" />}
                  {i === 4 && <ToolChainIcon label="Paper Print" accent="239,68,68" />}
                </div>
              </div>
            ))}
          </div>

          {/* The core problem quote */}
          <div
            style={{
              marginTop: 48,
              padding: '24px 28px',
              borderRadius: 8,
              background: 'rgba(245,158,11,0.04)',
              border: '1px solid rgba(245,158,11,0.15)',
              borderLeft: '3px solid rgba(245,158,11,0.5)',
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: 20,
              alignItems: 'center',
            }}
          >
            <img
              src={CLIENT_IMG}
              alt="Architect presenting plans to client"
              crossOrigin="anonymous"
              style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6, filter: 'saturate(0.4)' }}
            />
            <div>
              <p
                style={{
                  margin: '0 0 8px',
                  fontSize: 15,
                  fontWeight: 600,
                  color: 'rgba(226,232,240,0.8)',
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                }}
              >
                "The problem is that people can't visualise what the building proposal looks like — so even after all that work, you're still guessing whether the client truly understands what they're approving."
              </p>
              <div style={{ fontSize: 11, color: 'rgba(245,158,11,0.6)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em' }}>
                THE CORE PROBLEM
              </div>
            </div>
          </div>

          {/* Three photos illustrating the pain */}
          <div
            style={{
              marginTop: 40,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 12,
            }}
          >
            {[
              { img: SKETCH_IMG, label: 'Canva sketch over a satellite image', note: 'Imprecise. Client sees nothing.' },
              { img: PLANS_IMG, label: 'Draughtsman floor plan', note: 'Days away. Still 2D.' },
              { img: CLIENT_IMG, label: 'Paper render presentation', note: 'Client still can\'t visualise it.' },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  position: 'relative',
                  borderRadius: 7,
                  overflow: 'hidden',
                  border: '1px solid rgba(245,158,11,0.12)',
                }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  crossOrigin="anonymous"
                  style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block', filter: 'saturate(0.3) brightness(0.55)' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(6,8,16,0.9) 0%, transparent 60%)',
                  }}
                />
                <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(226,232,240,0.7)', marginBottom: 2 }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(245,158,11,0.55)', fontFamily: 'var(--font-mono)' }}>
                    {item.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Solution ── */}
      <section
        style={{
          padding: '100px 24px',
          background: 'var(--ink)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(61,214,245,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(61,214,245,0.025) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

          {/* Arrow between sections */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 56,
              gap: 16,
            }}
          >
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, rgba(61,214,245,0.2))' }} />
            <div
              style={{
                padding: '8px 20px',
                borderRadius: 999,
                background: 'rgba(61,214,245,0.07)',
                border: '1px solid rgba(61,214,245,0.2)',
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--neon-blue)',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.08em',
              }}
            >
              REPLACED BY
            </div>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, rgba(61,214,245,0.2))' }} />
          </div>

          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--neon-blue)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--neon-blue)',
                  boxShadow: '0 0 8px var(--neon-blue)',
                  display: 'inline-block',
                }}
              />
              The ArchVR Workflow
            </div>
            <h2
              style={{
                margin: '0 0 16px',
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'rgba(226,232,240,0.97)',
                lineHeight: 1.2,
              }}
            >
              One platform. Four steps. Client walks through it{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #3dd6f5, #8b5cf6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                today.
              </span>
            </h2>
            <p
              style={{
                margin: '0 auto',
                fontSize: 15,
                color: 'rgba(148,163,184,0.55)',
                maxWidth: 520,
                lineHeight: 1.7,
              }}
            >
              No more juggling five tools. No more waiting on a draughtsman. No more static renders a client can't connect with.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
              gap: 32,
              alignItems: 'start',
            }}
          >
            {/* Steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {NEW_WORKFLOW.map((step, i) => (
                <div
                  key={step.num}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '56px 1fr',
                    gap: 18,
                    padding: '24px 0',
                    borderBottom: i < NEW_WORKFLOW.length - 1 ? '1px solid rgba(61,214,245,0.06)' : 'none',
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      fontSize: 36,
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      background: 'linear-gradient(135deg, rgba(61,214,245,0.7), rgba(139,92,246,0.5))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1,
                      letterSpacing: '-0.04em',
                    }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <h3
                      style={{
                        margin: '0 0 6px',
                        fontSize: 15,
                        fontWeight: 700,
                        color: 'rgba(226,232,240,0.9)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {step.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13, color: 'rgba(148,163,184,0.55)', lineHeight: 1.65 }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}

              <button
                onClick={() => navigate('/projects/new')}
                style={{
                  marginTop: 28,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 28px',
                  borderRadius: 6,
                  border: 'none',
                  background: 'var(--neon-blue)',
                  color: '#060810',
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: 'var(--font-brand)',
                  cursor: 'pointer',
                  boxShadow: '0 0 24px rgba(61,214,245,0.3)',
                  transition: 'all 0.2s',
                  alignSelf: 'flex-start',
                }}
              >
                Start Your First Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* VR photo */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  inset: -1,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, rgba(61,214,245,0.2), rgba(139,92,246,0.15))',
                }}
              />
              <div style={{ position: 'relative', borderRadius: 9, overflow: 'hidden' }}>
                <img
                  src={VR_IMG}
                  alt="Person experiencing VR architectural walkthrough"
                  crossOrigin="anonymous"
                  style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: 420 }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(6,8,16,0.7) 0%, transparent 50%)',
                  }}
                />
                <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 14px',
                      borderRadius: 6,
                      background: 'rgba(6,8,16,0.8)',
                      border: '1px solid rgba(61,214,245,0.25)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: 'var(--neon-blue)',
                        boxShadow: '0 0 8px var(--neon-blue)',
                        display: 'inline-block',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--neon-blue)', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
                      Walk through it before a brick is laid
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="how" style={{ padding: '100px 24px', background: 'var(--ink-deep)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--neon-violet)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
                marginBottom: 14,
              }}
            >
              What ArchVR Does
            </div>
            <h2
              style={{
                margin: '0 0 14px',
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'rgba(226,232,240,0.97)',
                lineHeight: 1.15,
              }}
            >
              Everything the design chain needed. Nothing it wasted.
            </h2>
            <p
              style={{
                margin: '0 auto',
                fontSize: 15,
                color: 'rgba(148,163,184,0.55)',
                maxWidth: 500,
                lineHeight: 1.65,
              }}
            >
              From initial brief to immersive VR walkthrough — every stage of the design process, in one place.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 14,
            }}
          >
            {FEATURES.map((f) => (
              <div
                key={f.title}
                style={{
                  padding: '22px',
                  background: 'var(--ink-surface)',
                  border: '1px solid var(--ink-border)',
                  borderRadius: 8,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = 'rgba(61,214,245,0.15)';
                  el.style.background = 'var(--ink-raised)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = 'var(--ink-border)';
                  el.style.background = 'var(--ink-surface)';
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 7,
                    background: 'rgba(61,214,245,0.07)',
                    border: '1px solid rgba(61,214,245,0.13)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--neon-blue)',
                    marginBottom: 14,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    margin: '0 0 7px',
                    fontSize: 14,
                    fontWeight: 700,
                    color: 'rgba(226,232,240,0.9)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: 'rgba(148,163,184,0.55)', lineHeight: 1.65 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section id="vr" style={{ padding: '100px 24px', background: 'var(--ink)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--neon-blue)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
                marginBottom: 14,
              }}
            >
              Use Cases
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'rgba(226,232,240,0.97)',
                lineHeight: 1.15,
              }}
            >
              For every kind of building project
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 14,
            }}
          >
            {[
              { img: INTERIOR_IMG, label: 'Commercial & Interiors', desc: 'Offices, retail, hospitality — visualise the experience your customers will have before fit-out begins.' },
              { img: RENO_IMG, label: 'Renovations', desc: 'Transform existing spaces. Show clients exactly what a kitchen, bathroom, or full-home refurbishment will look like in real life.' },
              { img: COLLAB_IMG, label: 'Residential New Builds', desc: 'Custom homes from the ground up. Walk clients through every room before a single foundation is poured.' },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  position: 'relative',
                  borderRadius: 8,
                  overflow: 'hidden',
                  border: '1px solid var(--ink-border)',
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(61,214,245,0.22)';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--ink-border)';
                  (e.currentTarget as HTMLDivElement).style.transform = 'none';
                }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  crossOrigin="anonymous"
                  style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(6,8,16,0.95) 0%, rgba(6,8,16,0.2) 60%)',
                  }}
                />
                <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
                  <h3 style={{ margin: '0 0 5px', fontSize: 15, fontWeight: 700, color: 'rgba(226,232,240,0.95)', letterSpacing: '-0.01em' }}>
                    {item.label}
                  </h3>
                  <p style={{ margin: 0, fontSize: 12, color: 'rgba(148,163,184,0.6)', lineHeight: 1.55 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--ink-deep)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 500,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(61,214,245,0.07), transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <h2
            style={{
              margin: '0 0 14px',
              fontSize: 'clamp(26px, 4vw, 40px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'rgba(226,232,240,0.97)',
              lineHeight: 1.15,
            }}
          >
            Stop guessing. Start experiencing.
          </h2>
          <p style={{ margin: '0 0 32px', fontSize: 15, color: 'rgba(148,163,184,0.55)', lineHeight: 1.7 }}>
            Create your first project in under two minutes. Add rooms, generate a VR preview, and share it with your client — today. No draughtsman required.
          </p>
          <button
            onClick={() => navigate('/projects/new')}
            style={{
              padding: '15px 40px',
              borderRadius: 7,
              border: 'none',
              background: 'var(--neon-blue)',
              color: '#060810',
              fontSize: 15,
              fontWeight: 700,
              fontFamily: 'var(--font-brand)',
              cursor: 'pointer',
              boxShadow: '0 0 40px rgba(61,214,245,0.35)',
              letterSpacing: '-0.01em',
              transition: 'all 0.2s',
            }}
          >
            Start Your First Project — It is Free
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}