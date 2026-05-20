import { useState } from 'react';
import { toast } from 'sonner';
import { Room } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface Props {
  initial?: Partial<Room>;
  onSave: (data: Omit<Room, 'id'>) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function RoomForm({ initial, onSave, onCancel, submitLabel = 'Add Room' }: Props) {
  const [name, setName] = useState(initial?.name ?? '');
  const [width, setWidth] = useState(String(initial?.width ?? ''));
  const [length, setLength] = useState(String(initial?.length ?? ''));
  const [height, setHeight] = useState(String(initial?.height ?? '2.7'));
  const [notes, setNotes] = useState(initial?.notes ?? '');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Room name is required');
      return;
    }
    const w = parseFloat(width);
    const l = parseFloat(length);
    const h = parseFloat(height);
    if (!w || w <= 0) { toast.error('Width must be a positive number'); return; }
    if (!l || l <= 0) { toast.error('Length must be a positive number'); return; }
    if (!h || h <= 0) { toast.error('Height must be a positive number'); return; }
    onSave({ name: name.trim(), width: w, length: l, height: h, notes: notes.trim() });
  }

  const fieldStyle: React.CSSProperties = {
    background: 'var(--ink-surface)',
    border: '1px solid var(--ink-border)',
    borderRadius: 5,
    color: '#e2e8f0',
    fontSize: 13,
    fontFamily: 'var(--font-brand)',
    padding: '8px 12px',
    width: '100%',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 11,
    fontWeight: 600,
    color: 'rgba(148,163,184,0.6)',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: 4,
    display: 'block',
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <label style={labelStyle}>Room Name</label>
        <input
          style={fieldStyle}
          placeholder="Living Room, Master Bedroom…"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { label: 'Width (m)', val: width, set: setWidth },
          { label: 'Length (m)', val: length, set: setLength },
          { label: 'Height (m)', val: height, set: setHeight },
        ].map(({ label, val, set }) => (
          <div key={label}>
            <label style={labelStyle}>{label}</label>
            <input
              type="number"
              min="0.1"
              step="0.1"
              style={fieldStyle}
              placeholder="m"
              value={val}
              onChange={(e) => set(e.target.value)}
            />
          </div>
        ))}
      </div>

      <div>
        <label style={labelStyle}>Notes (optional)</label>
        <textarea
          style={{ ...fieldStyle, resize: 'vertical', minHeight: 60, padding: '8px 12px' }}
          placeholder="Any special requirements, materials, or constraints…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 4 }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: '8px 16px',
            borderRadius: 5,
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
          type="submit"
          style={{
            padding: '8px 20px',
            borderRadius: 5,
            border: 'none',
            background: 'var(--neon-blue)',
            color: '#060810',
            fontSize: 13,
            fontWeight: 700,
            fontFamily: 'var(--font-brand)',
            cursor: 'pointer',
            boxShadow: '0 0 16px rgba(61,214,245,0.25)',
          }}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}