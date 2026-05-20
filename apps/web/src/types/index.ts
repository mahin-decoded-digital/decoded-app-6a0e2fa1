export type ProjectType = 'new-build' | 'renovation' | 'interior' | 'commercial' | 'residential';
export type ProjectStatus = 'draft' | 'design' | 'review' | 'approved' | 'construction';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  description: string;
  address: string;
  totalArea: number; // sqm
  budget: number;
  vrEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
  thumbnail?: string;
  rooms: Room[];
}

export interface Room {
  id: string;
  name: string;
  width: number; // meters
  length: number; // meters
  height: number; // meters
  notes: string;
}

export interface DesignNote {
  id: string;
  projectId: string;
  content: string;
  category: 'structural' | 'aesthetic' | 'compliance' | 'client';
  createdAt: Date;
}