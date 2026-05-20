import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Navbar } from '@/components/Navbar';
import { useProjectStore } from '@/stores/projectStore';
import { Project } from '@/types';

const PROJECT_TYPES: { value: Project['type']; label: string; desc: string }[] = [
  { value: 'new-build', label: 'New Build', desc: 'Construction of a new building from the ground up' },
  { value: 'renovation', label: 'Renovation', desc: 'Major refurbishment of an existing building' },
  { value: 'interior', label: 'Interior Fit-Out', desc: 'Internal remodelling, finishes, and fit-out' },
  { value: 'commercial', label: 'Commercial', desc: 'Offices, retail, hospitality, or industrial' },
  { value: 'residential', label: 'Residential', desc: 'Houses, apartments, or multi-unit developments' },
];

export default function NewProjectPage() {
  // === auto fetch-on-mount (backend planner) ===
  const fetchProjects = useProjectStore((s) => s.fetchProjects);
  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);
  // === end auto fetch-on-mount ===

  const navigate = useNavigate();
  const addProject = useProjectStore((s) => s.addProject);

  const [name, setName] = useState('');
  const [type, setType] = useState<Project['type']>('new-build');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [totalArea, setTotalArea] = useState('');
  const [budget, setBudget] = useState('');
  const [vrEnabled, setVrEnabled] = useState(true);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { toast.error('Project name is required'); return; }
    if (!address.trim()) { toast.error('Address is required'); return; }
    const area = parseFloat(totalArea);
    if (!area || area <= 0) { toast.error('Total area must be a positive number'); return; }
    const bud = parseFloat(budget);
    if (!bud || bud <= 0) { toast.error('Budget must be a positive number'); return; }

    const id = addProject({
      name: name.trim(),
      type,
      description: description.trim(),
      address: address.trim(),
      totalArea: area,
      budget: bud,
      vrEnabled,
      status: 'draft',
    });

    toast.success('Project created — add rooms to enable VR preview');
    navigate(`/projects/${id}`);
  }

  const fieldStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--ink-surface)',
    border: '1px solid var(--ink-border)',
    borderRadius: 6,
    color: '#e2e8f0',
    fontSize: 14,
    fontFamily: 'var(--font-brand)',
    padding: '10px 14px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.15s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 11,
    fontWeight: 600,
    color: 'rgba(148,163,184,0.55)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    fontFamily: 'var(--font-mono)',
    marginBottom: 6,
  };

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh', fontFamily: 'var(--font-brand)' }}>
      <Navbar />

      <main
        style={{
          paddingTop: 64,
          maxWidth: 760,
          margin: '0 auto',
          padding: '80px 24px 80px',
        }}
      >
        {/* Back link */}
        <button
          onClick={() => navigate('/projects')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: 'none',
            border: 'none',
            color: 'rgba(148,163,184,0.5)',
            fontSize: 12,
            fontFamily: 'var(--font-mono)',
            cursor: 'pointer',
            padding: 0,
            marginBottom: 32,
            transition: 'color 0.15s',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to Projects
        </button>

        <div style={{ marginBottom: 36 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'rgba(148,163,184,0.4)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-mono)',
              marginBottom: 8,
            }}
          >
            New Project
          </div>
          <h1
            style={{
              margin: '0 0 8px',
              fontSize: 32,
              fontWeight: 700,
              color: '#e2e8f0',
              letterSpacing: '-0.03em',
            }}
          >
            Define your building
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(148,163,184,0.5)', lineHeight: 1.6 }}>
            Set the foundational details. You will add individual rooms in the next step to unlock the VR preview.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Project name */}
          <div>
            <label style={labelStyle}>Project Name *</label>
            <input
              style={fieldStyle}
              placeholder="e.g. Smith Residence, Auckland CBD Office Fit-Out…"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Project type */}
          <div>
            <label style={labelStyle}>Project Type *</label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: 8,
              }}
            >
              {PROJECT_TYPES.map((t) => (
                <div
                  key={t.value}
                  onClick={() => setType(t.value)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 6,
                    border: `1px solid ${type === t.value ? 'rgba(61,214,245,0.35)' : 'var(--ink-border)'}`,
                    background: type === t.value ? 'rgba(61,214,245,0.07)' : 'var(--ink-surface)',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: type === t.value ? 'var(--neon-blue)' : '#e2e8f0',
                      marginBottom: 3,
                    }}
                  >
                    {t.label}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(148,163,184,0.45)', lineHeight: 1.4 }}>
                    {t.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Address */}
          <div>
            <label style={labelStyle}>Site Address *</label>
            <input
              style={fieldStyle}
              placeholder="123 Queen Street, Auckland CBD…"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Area & Budget */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={labelStyle}>Total Area (m²) *</label>
              <input
                type="number"
                min="1"
                step="0.5"
                style={fieldStyle}
                placeholder="e.g. 250"
                value={totalArea}
                onChange={(e) => setTotalArea(e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Budget ($) *</label>
              <input
                type="number"
                min="1"
                step="1000"
                style={fieldStyle}
                placeholder="e.g. 450000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Description (optional)</label>
            <textarea
              style={{ ...fieldStyle, minHeight: 90, resize: 'vertical', padding: '10px 14px' }}
              placeholder="Describe the project brief, client goals, or any special requirements…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* VR toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 14,
              padding: '16px 18px',
              borderRadius: 7,
              border: `1px solid ${vrEnabled ? 'rgba(61,214,245,0.2)' : 'var(--ink-border)'}`,
              background: vrEnabled ? 'rgba(61,214,245,0.04)' : 'var(--ink-surface)',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
            onClick={() => setVrEnabled((v) => !v)}
          >
            <div
              style={{
                width: 40,
                height: 24,
                borderRadius: 12,
                background: vrEnabled ? 'var(--neon-blue)' : 'rgba(255,255,255,0.1)',
                position: 'relative',
                flexShrink: 0,
                marginTop: 2,
                transition: 'background 0.2s',
                boxShadow: vrEnabled ? '0 0 10px rgba(61,214,245,0.4)' : 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 3,
                  left: vrEnabled ? 19 : 3,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: vrEnabled ? '#060810' : 'rgba(148,163,184,0.6)',
                  transition: 'left 0.2s',
                }}
              />
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: vrEnabled ? 'var(--neon-blue)' : '#e2e8f0',
                  marginBottom: 3,
                }}
              >
                Enable VR Experience
              </div>
              <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.5)', lineHeight: 1.5 }}>
                Generates an immersive walkthrough once rooms are added. Highly recommended for client presentations.
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid var(--ink-border)' }} />

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              style={{
                padding: '12px 24px',
                borderRadius: 6,
                border: '1px solid var(--ink-border)',
                background: 'transparent',
                color: 'rgba(148,163,184,0.7)',
                fontSize: 14,
                fontFamily: 'var(--font-brand)',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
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
                transition: 'all 0.15s',
              }}
            >
              Create Project
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}