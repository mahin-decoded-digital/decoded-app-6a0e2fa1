import { create } from 'zustand';
import { Project, Room } from '@/types';
import { apiUrl } from '@/lib/api';
import { toast } from 'sonner';

// Ensure every project from the API always has a rooms array
function normalizeProject(p: Project): Project {
  return { ...p, rooms: Array.isArray(p.rooms) ? p.rooms : [] };
}

interface ProjectStore {
  projects: Project[];
  activeProjectId: string | null;
  loading: boolean;
  error: string | null;
  loaded: boolean;
  fetchProjects: () => Promise<void>;
  addProject: (data: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'rooms'>) => Promise<string>;
  updateProject: (id: string, data: Partial<Omit<Project, 'id' | 'createdAt'>>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addRoom: (projectId: string, room: Omit<Room, 'id'>) => Promise<void>;
  updateRoom: (projectId: string, roomId: string, data: Partial<Omit<Room, 'id'>>) => Promise<void>;
  deleteRoom: (projectId: string, roomId: string) => Promise<void>;
  setActiveProject: (id: string | null) => void;
  toggleVR: (id: string) => Promise<void>;
}

export const useProjectStore = create<ProjectStore>()(
  (set, get) => ({
    projects: [],
    activeProjectId: null,
    loading: false,
    error: null,
    loaded: false,

    fetchProjects: async () => {
      if (get().loading || get().loaded) return;
      set({ loading: true, error: null });
      try {
        const res = await fetch(apiUrl('/api/projects'));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw: Project[] = await res.json();
        const projects = raw.map(normalizeProject);
        set({ projects, loading: false, loaded: true });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load projects';
        set({ loading: false, error: message });
        toast.error(message);
      }
    },

    addProject: async (data) => {
      try {
        const res = await fetch(apiUrl('/api/projects'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const project = normalizeProject(await res.json());
        set((s) => ({ projects: [...s.projects, project] }));
        return project.id;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create project';
        set({ error: message });
        toast.error(message);
        return '';
      }
    },

    updateProject: async (id, data) => {
      const previous = get().projects;
      set((s) => ({
        projects: s.projects.map((p) =>
          p.id === id ? { ...p, ...data, updatedAt: new Date() } : p
        ),
      }));
      try {
        const res = await fetch(apiUrl(`/api/projects/${id}`), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const updated = normalizeProject(await res.json());
        set((s) => ({
          projects: s.projects.map((p) => (p.id === id ? updated : p)),
        }));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update project';
        set({ projects: previous, error: message });
        toast.error(message);
      }
    },

    deleteProject: async (id) => {
      const previous = get().projects;
      const previousActiveId = get().activeProjectId;
      set((s) => ({
        projects: s.projects.filter((p) => p.id !== id),
        activeProjectId: s.activeProjectId === id ? null : s.activeProjectId,
      }));
      try {
        const res = await fetch(apiUrl(`/api/projects/${id}`), { method: 'DELETE' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete project';
        set({ projects: previous, activeProjectId: previousActiveId, error: message });
        toast.error('Could not delete the project — restoring it');
      }
    },

    addRoom: async (projectId, room) => {
      const previous = get().projects;
      try {
        const project = get().projects.find((p) => p.id === projectId);
        if (!project) throw new Error('Project not found');
        const updatedRooms = [...(project.rooms ?? []), room];
        const res = await fetch(apiUrl(`/api/projects/${projectId}`), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rooms: updatedRooms }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const updated = normalizeProject(await res.json());
        set((s) => ({
          projects: s.projects.map((p) => (p.id === projectId ? updated : p)),
        }));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to add room';
        set({ projects: previous, error: message });
        toast.error(message);
      }
    },

    updateRoom: async (projectId, roomId, data) => {
      const previous = get().projects;
      set((s) => ({
        projects: s.projects.map((p) =>
          p.id === projectId
            ? {
                ...p,
                rooms: (p.rooms ?? []).map((r) => (r.id === roomId ? { ...r, ...data } : r)),
                updatedAt: new Date(),
              }
            : p
        ),
      }));
      try {
        const project = get().projects.find((p) => p.id === projectId);
        if (!project) throw new Error('Project not found');
        const res = await fetch(apiUrl(`/api/projects/${projectId}`), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rooms: project.rooms ?? [] }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const updated = normalizeProject(await res.json());
        set((s) => ({
          projects: s.projects.map((p) => (p.id === projectId ? updated : p)),
        }));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update room';
        set({ projects: previous, error: message });
        toast.error(message);
      }
    },

    deleteRoom: async (projectId, roomId) => {
      const previous = get().projects;
      set((s) => ({
        projects: s.projects.map((p) =>
          p.id === projectId
            ? {
                ...p,
                rooms: (p.rooms ?? []).filter((r) => r.id !== roomId),
                updatedAt: new Date(),
              }
            : p
        ),
      }));
      try {
        const project = get().projects.find((p) => p.id === projectId);
        if (!project) throw new Error('Project not found');
        const res = await fetch(apiUrl(`/api/projects/${projectId}`), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rooms: project.rooms ?? [] }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const updated = normalizeProject(await res.json());
        set((s) => ({
          projects: s.projects.map((p) => (p.id === projectId ? updated : p)),
        }));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete room';
        set({ projects: previous, error: message });
        toast.error('Could not delete the room — restoring it');
      }
    },

    setActiveProject: (id) => {
      set({ activeProjectId: id });
    },

    toggleVR: async (id) => {
      const previous = get().projects;
      const project = get().projects.find((p) => p.id === id);
      if (!project) return;
      set((s) => ({
        projects: s.projects.map((p) =>
          p.id === id ? { ...p, vrEnabled: !p.vrEnabled, updatedAt: new Date() } : p
        ),
      }));
      try {
        const res = await fetch(apiUrl(`/api/projects/${id}`), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ vrEnabled: !project.vrEnabled }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const updated = normalizeProject(await res.json());
        set((s) => ({
          projects: s.projects.map((p) => (p.id === id ? updated : p)),
        }));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to toggle VR';
        set({ projects: previous, error: message });
        toast.error(message);
      }
    },
  })
);