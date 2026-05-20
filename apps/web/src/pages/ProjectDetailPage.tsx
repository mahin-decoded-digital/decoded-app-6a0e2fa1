import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Navbar } from '@/components/Navbar';
import { VRViewer } from '@/components/VRViewer';
import { RoomForm } from '@/components/RoomForm';
import { useProjectStore } from '@/stores/projectStore';
import { Project, Room } from '@/types';

const STATUS_OPTIONS: Project['status'][] = ['draft', 'design', 'review', 'approved', 'construction'];

const STATUS_COLORS: Record<Project['status'], { bg: string; text: string }> = {
  draft: { bg: 'rgba(148,163,184,0.1)', text: 'rgba(148,163,184,0.8)' },
  design: { bg: 'rgba(61,214,245,0.1)', text: '#3dd6f5' },
  review: { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b' },
  approved: { bg: 'rgba(16,232,160,0.1)', text: '#10e8a0' },
  construction: { bg: 'rgba(139,92,246,0.12)', text: '#8b5cf6' },
};

const TYPE_LABEL: Record<Project['type'], string> = {
  'new-build': 'New Build',
  renovation: 'Renovation',
  interior: 'Interior',
  commercial: 'Commercial',
  residential: 'Residential',
};

function tabStyle(activeTab: string, tab: string): React.CSSProperties {
  return {
    padding: '8px 18px',
    borderRadius: 0,
    background: 'transparent',
    color: activeTab === tab ? 'var(--neon-blue)' : 'rgba(148,163,184,0.55)',
    fontSize: 13,
    fontWeight: activeTab === tab ? 600 : 400,
    fontFamily: 'var(--font-brand)',
    cursor: 'pointer',
    border: 'none',
    borderBottom: `2px solid ${activeTab === tab ? 'var(--neon-blue)' : 'transparent'}`,
    transition: 'all 0.15s',
  };
}

export default function ProjectDetailPage() {
  // === auto fetch-on-mount (backend planner) ===
  const fetchProjects = useProjectStore((s) => s.fetchProjects);
  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);
  // === end auto fetch-on-mount ===

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const projects = useProjectStore((s) => s.projects);
  const updateProject = useProjectStore((s) => s.updateProject);
  const deleteProject = useProjectStore((s) => s.deleteProject);
  const addRoom = useProjectStore((s) => s.addRoom);
  const updateRoom = useProjectStore((s) => s.updateRoom);
  const deleteRoom = useProjectStore((s) => s.deleteRoom);
  const toggleVR = useProjectStore((s) => s.toggleVR);

  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'vr'>('overview');
  const [showRoomForm, setShowRoomForm] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const project = useMemo(() => projects.find((p) => p.id === id) ?? null, [projects, id]);

  const totalFloorArea = useMemo(
    () => (project ? project.rooms.reduce((acc, r) => acc + r.width * r.length, 0) : 0),
    [project]
  );

  const editingRoom = useMemo(
    () => (editingRoomId && project ? project.rooms.find((r) => r.id === editingRoomId) ?? null : null),
    [editingRoomId, project]
  );

  if (!id) return <Navigate to="/projects" />;
  if (!project) return <Navigate to="/projects" />;

  const status = STATUS_COLORS[project.status];

  function handleStatusChange(newStatus: Project['status']) {
    updateProject(id!, { status: newStatus });
    toast.success(`Status updated to ${newStatus}`);
  }

  function handleDeleteProject() {
    deleteProject(id!);
    toast.success('Project deleted');
    navigate('/projects');
  }

  function handleSaveRoom(data: Omit<Room, 'id'>) {
    if (editingRoomId) {
      updateRoom(id!, editingRoomId, data);
      setEditingRoomId(null);
      toast.success('Room updated');
    } else {
      addRoom(id!, data);
      setShowRoomForm(false);
      toast.success('Room added');
    }
  }

  function handleDeleteRoom(roomId: string) {
    deleteRoom(id!, roomId);
    toast.success('Room removed');
  }

  function handleSaveName() {
    if (!nameInput.trim()) { toast.error('Name cannot be empty'); return; }
    updateProject(id!, { name: nameInput.trim() });
    setEditingName(false);
  }

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh', fontFamily: 'var(--font-brand)' }}>
      <Navbar />

      <main style={{ paddingTop: 64 }}>
        {/* Project header */}
        <div
          style={{
            background: 'var(--ink-deep)',
            borderBottom: '1px solid var(--ink-border)',
            padding: '32px 24px 0',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            {/* Back */}
            <button
              onClick={() => navigate('/projects')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: 'none',
                border: 'none',
                color: 'rgba(148,163,184,0.45)',
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
                padding: 0,
                marginBottom: 20,
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              All Projects
            </button>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 20,
                flexWrap: 'wrap',
                marginBottom: 20,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {editingName ? (
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input
                      autoFocus
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveName();
                        if (e.key === 'Escape') setEditingName(false);
                      }}
                      style={{
                        fontSize: 24,
                        fontWeight: 700,
                        background: 'var(--ink-surface)',
                        border: '1px solid rgba(61,214,245,0.3)',
                        borderRadius: 5,
                        color: '#e2e8f0',
                        padding: '4px 10px',
                        outline: 'none',
                        fontFamily: 'var(--font-brand)',
                        letterSpacing: '-0.02em',
                      }}
                    />
                    <button
                      onClick={handleSaveName}
                      style={{ background: 'none', border: 'none', color: 'var(--neon-blue)', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-brand)' }}
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingName(false)}
                      style={{ background: 'none', border: 'none', color: 'rgba(148,163,184,0.5)', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-brand)' }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <h1
                      style={{
                        margin: 0,
                        fontSize: 26,
                        fontWeight: 700,
                        color: '#e2e8f0',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {project.name}
                    </h1>
                    <button
                      onClick={() => { setNameInput(project.name); setEditingName(true); }}
                      style={{ background: 'none', border: 'none', color: 'rgba(148,163,184,0.3)', cursor: 'pointer', padding: 4 }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: 12,
                      color: 'rgba(148,163,184,0.45)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {TYPE_LABEL[project.type]} · {project.address}
                  </span>
                  {project.vrEnabled && (
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: 'var(--neon-blue)',
                        background: 'rgba(61,214,245,0.07)',
                        border: '1px solid rgba(61,214,245,0.18)',
                        padding: '2px 8px',
                        borderRadius: 4,
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.06em',
                      }}
                    >
                      VR READY
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                {/* Status selector */}
                <select
                  value={project.status}
                  onChange={(e) => handleStatusChange(e.target.value as Project['status'])}
                  style={{
                    padding: '7px 12px',
                    borderRadius: 5,
                    border: `1px solid ${status.bg}`,
                    background: status.bg,
                    color: status.text,
                    fontSize: 12,
                    fontWeight: 600,
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    outline: 'none',
                    letterSpacing: '0.04em',
                    textTransform: 'capitalize',
                  }}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s} style={{ background: 'var(--ink-deep)', color: '#e2e8f0' }}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 5,
                    border: '1px solid rgba(239,68,68,0.2)',
                    background: 'rgba(239,68,68,0.06)',
                    color: 'rgba(239,68,68,0.7)',
                    fontSize: 12,
                    fontFamily: 'var(--font-brand)',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  Delete Project
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--ink-border)', marginBottom: -1 }}>
              {(['overview', 'rooms', 'vr'] as const).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={tabStyle(activeTab, tab)}>
                  {tab === 'vr' ? 'VR Viewer' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {tab === 'rooms' && (
                    <span
                      style={{
                        marginLeft: 6,
                        fontSize: 10,
                        fontFamily: 'var(--font-mono)',
                        background: 'rgba(255,255,255,0.08)',
                        padding: '1px 5px',
                        borderRadius: 3,
                      }}
                    >
                      {project.rooms.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab content */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 64px' }}>
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Stats row */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                  gap: 12,
                }}
              >
                {[
                  { label: 'Total Area', value: `${project.totalArea} m²` },
                  { label: 'Floor Area', value: `${totalFloorArea.toFixed(1)} m²` },
                  { label: 'Rooms', value: String(project.rooms.length) },
                  { label: 'Budget', value: `$${project.budget.toLocaleString()}` },
                  { label: 'Status', value: project.status.charAt(0).toUpperCase() + project.status.slice(1) },
                  { label: 'VR', value: project.vrEnabled ? 'Enabled' : 'Disabled' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: 'var(--ink-surface)',
                      border: '1px solid var(--ink-border)',
                      borderRadius: 6,
                      padding: '14px 16px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        color: 'rgba(148,163,184,0.4)',
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        marginBottom: 6,
                      }}
                    >
                      {stat.label}
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#e2e8f0',
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              {project.description && (
                <div
                  style={{
                    padding: '18px 20px',
                    background: 'var(--ink-surface)',
                    border: '1px solid var(--ink-border)',
                    borderRadius: 7,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      color: 'rgba(148,163,184,0.4)',
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: 8,
                    }}
                  >
                    Project Brief
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: 'rgba(203,213,225,0.7)', lineHeight: 1.65 }}>
                    {project.description}
                  </p>
                </div>
              )}

              {/* VR toggle */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 20px',
                  background: project.vrEnabled ? 'rgba(61,214,245,0.04)' : 'var(--ink-surface)',
                  border: `1px solid ${project.vrEnabled ? 'rgba(61,214,245,0.2)' : 'var(--ink-border)'}`,
                  borderRadius: 7,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onClick={() => {
                  toggleVR(id!);
                  toast.success(project.vrEnabled ? 'VR disabled' : 'VR enabled');
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginBottom: 3 }}>
                    VR Immersive Preview
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(148,163,184,0.5)' }}>
                    {project.vrEnabled
                      ? 'Enabled — clients can explore in VR'
                      : 'Disabled — enable to share VR walkthroughs'}
                  </div>
                </div>
                <div
                  style={{
                    width: 44,
                    height: 26,
                    borderRadius: 13,
                    background: project.vrEnabled ? 'var(--neon-blue)' : 'rgba(255,255,255,0.1)',
                    position: 'relative',
                    flexShrink: 0,
                    transition: 'background 0.2s',
                    boxShadow: project.vrEnabled ? '0 0 12px rgba(61,214,245,0.4)' : 'none',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 3,
                      left: project.vrEnabled ? 21 : 3,
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: project.vrEnabled ? '#060810' : 'rgba(148,163,184,0.6)',
                      transition: 'left 0.2s',
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ROOMS */}
          {activeTab === 'rooms' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Room form */}
              {(showRoomForm || editingRoomId) && (
                <div
                  style={{
                    background: 'var(--ink-surface)',
                    border: '1px solid rgba(61,214,245,0.2)',
                    borderRadius: 8,
                    padding: '20px',
                  }}
                >
                  <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#e2e8f0' }}>
                    {editingRoomId ? 'Edit Room' : 'Add New Room'}
                  </h3>
                  <RoomForm
                    initial={editingRoom ?? undefined}
                    onSave={handleSaveRoom}
                    onCancel={() => { setShowRoomForm(false); setEditingRoomId(null); }}
                    submitLabel={editingRoomId ? 'Save Changes' : 'Add Room'}
                  />
                </div>
              )}

              {/* Add room button */}
              {!showRoomForm && !editingRoomId && (
                <button
                  onClick={() => setShowRoomForm(true)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 18px',
                    borderRadius: 6,
                    border: '1px dashed rgba(61,214,245,0.25)',
                    background: 'rgba(61,214,245,0.03)',
                    color: 'var(--neon-blue)',
                    fontSize: 13,
                    fontWeight: 600,
                    fontFamily: 'var(--font-brand)',
                    cursor: 'pointer',
                    alignSelf: 'flex-start',
                    transition: 'all 0.15s',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add Room
                </button>
              )}

              {/* Empty state */}
              {project.rooms.length === 0 && !showRoomForm && (
                <div
                  style={{
                    padding: '48px 24px',
                    textAlign: 'center',
                    background: 'var(--ink-surface)',
                    border: '1px solid var(--ink-border)',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.3 }}>⬡</div>
                  <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>
                    No rooms defined yet
                  </p>
                  <p style={{ margin: 0, fontSize: 12, color: 'rgba(148,163,184,0.45)', lineHeight: 1.5 }}>
                    Add rooms with real dimensions to generate accurate floor plans and unlock the VR viewer.
                  </p>
                </div>
              )}

              {/* Room grid */}
              {project.rooms.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                    gap: 12,
                  }}
                >
                  {project.rooms.map((room) => (
                    <div
                      key={room.id}
                      style={{
                        background: 'var(--ink-surface)',
                        border: '1px solid var(--ink-border)',
                        borderRadius: 7,
                        padding: '14px 16px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: 10,
                        }}
                      >
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>{room.name}</span>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button
                            onClick={() => { setEditingRoomId(room.id); setShowRoomForm(false); }}
                            style={{ background: 'none', border: 'none', color: 'rgba(148,163,184,0.4)', cursor: 'pointer', padding: 3 }}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteRoom(room.id)}
                            style={{ background: 'none', border: 'none', color: 'rgba(239,68,68,0.4)', cursor: 'pointer', padding: 3 }}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14H6L5 6" />
                              <path d="M10 11v6M14 11v6" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                        {[
                          { label: 'W', value: `${room.width}m` },
                          { label: 'L', value: `${room.length}m` },
                          { label: 'H', value: `${room.height}m` },
                          { label: 'Area', value: `${(room.width * room.length).toFixed(1)}m²` },
                        ].map((stat) => (
                          <div
                            key={stat.label}
                            style={{
                              background: 'rgba(255,255,255,0.03)',
                              borderRadius: 4,
                              padding: '4px 8px',
                              display: 'flex',
                              justifyContent: 'space-between',
                            }}
                          >
                            <span style={{ fontSize: 10, color: 'rgba(148,163,184,0.4)', fontFamily: 'var(--font-mono)' }}>
                              {stat.label}
                            </span>
                            <span style={{ fontSize: 11, fontWeight: 600, color: '#cbd5e1', fontFamily: 'var(--font-mono)' }}>
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>
                      {room.notes && (
                        <p style={{ margin: '8px 0 0', fontSize: 11, color: 'rgba(148,163,184,0.4)', lineHeight: 1.5 }}>
                          {room.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VR VIEWER */}
          {activeTab === 'vr' && (
            <div>
              {!project.vrEnabled && (
                <div
                  style={{
                    marginBottom: 16,
                    padding: '12px 16px',
                    borderRadius: 6,
                    background: 'rgba(245,158,11,0.06)',
                    border: '1px solid rgba(245,158,11,0.15)',
                    fontSize: 13,
                    color: 'rgba(245,158,11,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  VR is disabled for this project. Enable it in the Overview tab.
                </div>
              )}
              <VRViewer rooms={project.rooms} projectName={project.name} />
            </div>
          )}
        </div>
      </main>

      {/* Delete confirm dialog */}
      {showDeleteConfirm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 200,
            padding: 24,
          }}
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            style={{
              background: 'var(--ink-surface)',
              border: '1px solid rgba(239,68,68,0.25)',
              borderRadius: 10,
              padding: '28px',
              maxWidth: 400,
              width: '100%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 700, color: '#e2e8f0' }}>
              Delete project?
            </h3>
            <p style={{ margin: '0 0 24px', fontSize: 13, color: 'rgba(148,163,184,0.6)', lineHeight: 1.6 }}>
              This will permanently delete{' '}
              <strong style={{ color: '#e2e8f0' }}>{project.name}</strong> and all its rooms. This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                style={{
                  padding: '9px 18px',
                  borderRadius: 6,
                  border: '1px solid var(--ink-border)',
                  background: 'transparent',
                  color: 'rgba(148,163,184,0.7)',
                  fontSize: 13,
                  fontFamily: 'var(--font-brand)',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteProject}
                style={{
                  padding: '9px 18px',
                  borderRadius: 6,
                  border: 'none',
                  background: 'rgba(239,68,68,0.85)',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: 'var(--font-brand)',
                  cursor: 'pointer',
                }}
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}