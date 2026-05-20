import { useState, useMemo } from 'react';
import { Room } from '@/types';

interface Props {
  rooms: Room[];
  projectName: string;
}

export function VRViewer({ rooms, projectName }: Props) {
  const [activeRoom, setActiveRoom] = useState<string | null>(rooms[0]?.id ?? null);
  const [viewMode, setViewMode] = useState<'plan' | 'perspective' | 'walkthrough'>('plan');

  const activeRoomData = useMemo(
    () => rooms.find((r) => r.id === activeRoom) ?? null,
    [rooms, activeRoom]
  );

  const gridCells = useMemo(() => {
    if (!activeRoomData) return [];
    const cols = Math.round(activeRoomData.width / 0.5);
    const rows = Math.round(activeRoomData.length / 0.5);
    return Array.from({ length: Math.min(cols * rows, 400) }, (_, i) => i);
  }, [activeRoomData]);

  if (rooms.length === 0) {
    return (
      <div
        style={{
          background: 'var(--ink-surface)',
          border: '1px solid var(--ink-border)',
          borderRadius: 8,
          padding: '48px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          textAlign: 'center',
        }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(61,214,245,0.3)"
          strokeWidth="1"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        </svg>
        <p style={{ margin: 0, fontSize: 13, color: 'rgba(148,163,184,0.5)' }}>
          Add rooms to unlock the VR viewer
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: 'var(--ink-surface)',
        border: '1px solid var(--ink-border)',
        borderRadius: 8,
        overflow: 'hidden',
      }}
    >
      {/* Toolbar */}
      <div
        style={{
          padding: '10px 16px',
          borderBottom: '1px solid var(--ink-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          background: 'var(--ink-deep)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#10e8a0',
              display: 'inline-block',
              boxShadow: '0 0 8px #10e8a0',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'rgba(148,163,184,0.6)',
            }}
          >
            VR PREVIEW — {projectName.toUpperCase()}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 4 }}>
          {(['plan', 'perspective', 'walkthrough'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                padding: '4px 10px',
                borderRadius: 4,
                border: 'none',
                background: viewMode === mode ? 'rgba(61,214,245,0.12)' : 'transparent',
                color: viewMode === mode ? 'var(--neon-blue)' : 'rgba(148,163,184,0.5)',
                fontSize: 10,
                fontWeight: 600,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex' }}>
        {/* Room list */}
        <div
          style={{
            width: 160,
            borderRight: '1px solid var(--ink-border)',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            background: 'var(--ink-deep)',
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: 'rgba(148,163,184,0.35)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '4px 8px',
            }}
          >
            Rooms
          </span>
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              style={{
                padding: '7px 10px',
                borderRadius: 5,
                border: 'none',
                textAlign: 'left',
                background: activeRoom === room.id ? 'rgba(61,214,245,0.1)' : 'transparent',
                color: activeRoom === room.id ? 'var(--neon-blue)' : 'rgba(148,163,184,0.65)',
                fontSize: 12,
                fontFamily: 'var(--font-brand)',
                fontWeight: activeRoom === room.id ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Viewport */}
        <div
          style={{
            flex: 1,
            minHeight: 320,
            position: 'relative',
            background: 'var(--ink)',
            overflow: 'hidden',
          }}
        >
          {/* Grid background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(61,214,245,0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(61,214,245,0.04) 1px, transparent 1px)
              `,
              backgroundSize: '24px 24px',
            }}
          />

          {activeRoomData && viewMode === 'plan' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 32,
              }}
            >
              {/* Floor plan representation */}
              <div
                style={{
                  position: 'relative',
                  width: Math.min(activeRoomData.width * 40, 300),
                  height: Math.min(activeRoomData.length * 40, 200),
                  background: 'rgba(61,214,245,0.04)',
                  border: '2px solid rgba(61,214,245,0.4)',
                }}
              >
                {/* Room name */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%,-50%)',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: 'rgba(61,214,245,0.8)',
                      fontFamily: 'var(--font-brand)',
                    }}
                  >
                    {activeRoomData.name}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: 'rgba(61,214,245,0.5)',
                      fontFamily: 'var(--font-mono)',
                      marginTop: 4,
                    }}
                  >
                    {activeRoomData.width}m × {activeRoomData.length}m
                  </div>
                </div>

                {/* Dimension labels */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: -20,
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    fontSize: 10,
                    color: 'rgba(148,163,184,0.4)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {activeRoomData.width}m
                </div>
                <div
                  style={{
                    position: 'absolute',
                    right: -28,
                    top: '50%',
                    transform: 'translateY(-50%) rotate(90deg)',
                    fontSize: 10,
                    color: 'rgba(148,163,184,0.4)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {activeRoomData.length}m
                </div>

                {/* Corner marks */}
                {[
                  { top: -1, left: -1, borderTop: '2px solid #3dd6f5', borderLeft: '2px solid #3dd6f5' },
                  { top: -1, right: -1, borderTop: '2px solid #3dd6f5', borderRight: '2px solid #3dd6f5' },
                  { bottom: -1, left: -1, borderBottom: '2px solid #3dd6f5', borderLeft: '2px solid #3dd6f5' },
                  { bottom: -1, right: -1, borderBottom: '2px solid #3dd6f5', borderRight: '2px solid #3dd6f5' },
                ].map((style, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      width: 10,
                      height: 10,
                      ...style,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {viewMode === 'perspective' && activeRoomData && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                perspective: '600px',
              }}
            >
              {/* Isometric room box */}
              <div style={{ transform: 'rotateX(30deg) rotateZ(-45deg)', transformStyle: 'preserve-3d' }}>
                <div
                  style={{
                    width: Math.min(activeRoomData.width * 35, 200),
                    height: Math.min(activeRoomData.length * 35, 150),
                    background: 'rgba(61,214,245,0.04)',
                    border: '1.5px solid rgba(61,214,245,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: 'rgba(61,214,245,0.7)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {activeRoomData.name}
                  </span>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'walkthrough' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
              }}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(139,92,246,0.5)"
                strokeWidth="1"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
              </svg>
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  color: 'rgba(148,163,184,0.45)',
                  fontFamily: 'var(--font-mono)',
                  textAlign: 'center',
                }}
              >
                Walkthrough mode requires a VR headset
                <br />
                <span style={{ color: 'var(--neon-blue)', marginTop: 4, display: 'block' }}>
                  Connect your device to continue
                </span>
              </p>
            </div>
          )}

          {/* HUD overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              display: 'flex',
              gap: 8,
            }}
          >
            {activeRoomData && (
              <div
                style={{
                  background: 'rgba(6,8,16,0.85)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid var(--ink-border)',
                  borderRadius: 5,
                  padding: '6px 10px',
                  fontSize: 10,
                  fontFamily: 'var(--font-mono)',
                  color: 'rgba(148,163,184,0.6)',
                  lineHeight: 1.6,
                }}
              >
                <div>W: {activeRoomData.width}m</div>
                <div>L: {activeRoomData.length}m</div>
                <div>H: {activeRoomData.height}m</div>
                <div style={{ color: 'rgba(61,214,245,0.6)', marginTop: 2 }}>
                  VOL: {(activeRoomData.width * activeRoomData.length * activeRoomData.height).toFixed(1)}m³
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}