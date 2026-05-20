import { useNavigate } from 'react-router-dom';
import { Project } from '@/types';

const STATUS_COLORS: Record<Project['status'], { bg: string; text: string; dot: string }> = {
  draft: { bg: 'rgba(148,163,184,0.1)', text: 'rgba(148,163,184,0.8)', dot: '#94a3b8' },
  design: { bg: 'rgba(61,214,245,0.1)', text: '#3dd6f5', dot: '#3dd6f5' },
  review: { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b', dot: '#f59e0b' },
  approved: { bg: 'rgba(16,232,160,0.1)', text: '#10e8a0', dot: '#10e8a0' },
  construction: { bg: 'rgba(139,92,246,0.12)', text: '#8b5cf6', dot: '#8b5cf6' },
};

const TYPE_LABEL: Record<Project['type'], string> = {
  'new-build': 'New Build',
  renovation: 'Renovation',
  interior: 'Interior',
  commercial: 'Commercial',
  residential: 'Residential',
};

interface Props {
  project: Project;
}

export function ProjectCard({ project }: Props) {
  const navigate = useNavigate();
  const status = STATUS_COLORS[project.status];

  return (
    <div
      onClick={() => navigate(`/projects/${project.id}`)}
      style={{
        background: 'var(--ink-surface)',
        border: '1px solid var(--ink-border)',
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'rgba(61,214,245,0.2)';
        el.style.background = 'var(--ink-raised)';
        el.style.boxShadow = '0 0 24px rgba(61,214,245,0.05)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'var(--ink-border)';
        el.style.background = 'var(--ink-surface)';
        el.style.boxShadow = 'none';
      }}
    >
      {/* Corner accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 2,
          height: 40,
          background: project.vrEnabled
            ? 'linear-gradient(180deg, #3dd6f5, transparent)'
            : 'linear-gradient(180deg, #8b5cf6, transparent)',
          opacity: 0.6,
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h3
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 600,
              color: '#e2e8f0',
              fontFamily: 'var(--font-brand)',
              letterSpacing: '-0.01em',
            }}
          >
            {project.name}
          </h3>
          <span
            style={{
              fontSize: 11,
              color: 'rgba(148,163,184,0.5)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {TYPE_LABEL[project.type]}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '3px 8px',
            borderRadius: 4,
            background: status.bg,
            border: `1px solid ${status.dot}22`,
          }}
        >
          <div
            style={{
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: status.dot,
            }}
          />
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: status.text,
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.04em',
              textTransform: 'capitalize',
            }}
          >
            {project.status}
          </span>
        </div>
      </div>

      {project.description && (
        <p
          style={{
            margin: '0 0 14px',
            fontSize: 12,
            color: 'rgba(148,163,184,0.55)',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8,
          marginBottom: 14,
        }}
      >
        {[
          { label: 'Area', value: `${project.totalArea ?? 0} m²` },
          { label: 'Rooms', value: String(project.rooms?.length ?? 0) },
          { label: 'Budget', value: `$${((project.budget ?? 0) / 1000).toFixed(0)}k` },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 4,
              padding: '6px 8px',
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: 'rgba(148,163,184,0.4)',
                fontFamily: 'var(--font-mono)',
                marginBottom: 2,
              }}
            >
              {stat.label}
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: '#cbd5e1',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {project.vrEnabled && (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '3px 8px',
              borderRadius: 4,
              background: 'rgba(61,214,245,0.07)',
              border: '1px solid rgba(61,214,245,0.18)',
              fontSize: 10,
              fontWeight: 700,
              color: 'var(--neon-blue)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.06em',
            }}
          >
            VR READY
          </span>
        )}
        <span
          style={{
            fontSize: 11,
            color: 'rgba(148,163,184,0.35)',
            fontFamily: 'var(--font-mono)',
            marginLeft: 'auto',
          }}
        >
          {new Date(project.updatedAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}