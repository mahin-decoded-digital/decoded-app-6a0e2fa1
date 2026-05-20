import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProjectCard } from '@/components/ProjectCard';
import { useProjectStore } from '@/stores/projectStore';
import { Project } from '@/types';

const STATUS_FILTERS: { label: string; value: Project['status'] | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Draft', value: 'draft' },
  { label: 'Design', value: 'design' },
  { label: 'Review', value: 'review' },
  { label: 'Approved', value: 'approved' },
  { label: 'Construction', value: 'construction' },
];

export default function ProjectsPage() {
  // === auto fetch-on-mount (backend planner) ===
  const fetchProjects = useProjectStore((s) => s.fetchProjects);
  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);
  // === end auto fetch-on-mount ===

  const navigate = useNavigate();
  const projects = useProjectStore((s) => s.projects);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<Project['status'] | 'all'>('all');

  const filtered = useMemo(() => {
    let list = projects;
    if (statusFilter !== 'all') {
      list = list.filter((p) => p.status === statusFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return list.slice().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [projects, search, statusFilter]);

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh', fontFamily: 'var(--font-brand)' }}>
      <Navbar />

      <main style={{ paddingTop: 64 }}>
        {/* Page header */}
        <div
          style={{
            borderBottom: '1px solid var(--ink-border)',
            background: 'var(--ink-deep)',
            padding: '40px 24px 28px',
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'rgba(148,163,184,0.4)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: 6,
                }}
              >
                ArchVR / Projects
              </div>
              <h1
                style={{
                  margin: 0,
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#e2e8f0',
                  letterSpacing: '-0.02em',
                }}
              >
                Your Projects
              </h1>
              <p style={{ margin: '6px 0 0', fontSize: 13, color: 'rgba(148,163,184,0.5)' }}>
                {projects.length === 0
                  ? 'No projects yet'
                  : `${projects.length} project${projects.length === 1 ? '' : 's'} total`}
              </p>
            </div>

            <button
              onClick={() => navigate('/projects/new')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 22px',
                borderRadius: 6,
                border: 'none',
                background: 'var(--neon-blue)',
                color: '#060810',
                fontSize: 13,
                fontWeight: 700,
                fontFamily: 'var(--font-brand)',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(61,214,245,0.25)',
                transition: 'all 0.15s',
                flexShrink: 0,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New Project
            </button>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            borderBottom: '1px solid var(--ink-border)',
            background: 'var(--ink-surface)',
            padding: '14px 24px',
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {/* Search */}
            <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: 320 }}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(148,163,184,0.4)"
                strokeWidth="2"
                style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects…"
                style={{
                  width: '100%',
                  paddingLeft: 32,
                  paddingRight: 12,
                  paddingTop: 7,
                  paddingBottom: 7,
                  background: 'var(--ink)',
                  border: '1px solid var(--ink-border)',
                  borderRadius: 5,
                  color: '#e2e8f0',
                  fontSize: 13,
                  fontFamily: 'var(--font-brand)',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Status tabs */}
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {STATUS_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setStatusFilter(f.value)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 4,
                    border: 'none',
                    background: statusFilter === f.value ? 'rgba(61,214,245,0.1)' : 'transparent',
                    color: statusFilter === f.value ? 'var(--neon-blue)' : 'rgba(148,163,184,0.6)',
                    fontSize: 12,
                    fontWeight: statusFilter === f.value ? 700 : 400,
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    letterSpacing: '0.02em',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 64px' }}>
          {projects.length === 0 ? (
            /* Empty state */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '80px 24px',
                textAlign: 'center',
              }}
            >
              {/* Architectural icon */}
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 16,
                  background: 'var(--ink-surface)',
                  border: '1px solid var(--ink-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 28,
                  position: 'relative',
                }}
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(61,214,245,0.35)"
                  strokeWidth="1"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                {/* Corner marks */}
                <div style={{ position: 'absolute', top: -1, left: -1, width: 10, height: 10, borderTop: '1.5px solid rgba(61,214,245,0.3)', borderLeft: '1.5px solid rgba(61,214,245,0.3)' }} />
                <div style={{ position: 'absolute', bottom: -1, right: -1, width: 10, height: 10, borderBottom: '1.5px solid rgba(61,214,245,0.3)', borderRight: '1.5px solid rgba(61,214,245,0.3)' }} />
              </div>

              <h2
                style={{
                  margin: '0 0 10px',
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#e2e8f0',
                  letterSpacing: '-0.02em',
                }}
              >
                Your blueprint awaits
              </h2>
              <p
                style={{
                  margin: '0 0 28px',
                  fontSize: 14,
                  color: 'rgba(148,163,184,0.55)',
                  maxWidth: 380,
                  lineHeight: 1.6,
                }}
              >
                Create your first project and transform your design brief into an immersive VR experience your clients can walk through.
              </p>
              <button
                onClick={() => navigate('/projects/new')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 28px',
                  borderRadius: 6,
                  border: 'none',
                  background: 'var(--neon-blue)',
                  color: '#060810',
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: 'var(--font-brand)',
                  cursor: 'pointer',
                  boxShadow: '0 0 24px rgba(61,214,245,0.3)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Create Your First Project
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div
              style={{
                padding: '60px 24px',
                textAlign: 'center',
                color: 'rgba(148,163,184,0.45)',
                fontSize: 14,
              }}
            >
              No projects match your filters. Try adjusting the search or status.
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: 16,
              }}
            >
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}