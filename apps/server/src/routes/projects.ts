import { Router } from 'express';
import { db } from '../lib/db.js';

type WithMongoId = { _id: string; [key: string]: unknown };
function project<T extends WithMongoId>(doc: T): Omit<T, '_id'> & { id: string } {
  const { _id, ...rest } = doc;
  return { id: _id, ...rest } as Omit<T, '_id'> & { id: string };
}

const router = Router();

// list
router.get('/', async (req, res) => {
  const items = await db.collection('projects').find();
  res.json(items.map(project));
});

// get
router.get('/:id', async (req, res) => {
  const item = await db.collection('projects').findById(req.params.id);
  if (!item) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json(project(item));
});

// create
router.post('/', async (req, res) => {
  const body = req.body as {
    name?: string;
    type?: string;
    status?: string;
    description?: string;
    address?: string;
    totalArea?: number;
    budget?: number;
    vrEnabled?: boolean;
    thumbnail?: string;
    rooms?: any[];
  };
  if (!body || !body.name) {
    res.status(400).json({ error: 'name is required' });
    return;
  }
  const now = new Date().toISOString();
  const doc: Record<string, unknown> = {
    ...body,
    status: body.status ?? 'active',
    createdAt: now,
    updatedAt: now,
  };
  delete (doc as { id?: unknown }).id;
  const id = await db.collection('projects').insertOne(doc);
  const created = await db.collection('projects').findById(id);
  if (!created) {
    res.status(500).json({ error: 'failed to create' });
    return;
  }
  res.status(201).json(project(created));
});

// update
router.put('/:id', async (req, res) => {
  const body = req.body as {
    name?: string;
    type?: string;
    status?: string;
    description?: string;
    address?: string;
    totalArea?: number;
    budget?: number;
    vrEnabled?: boolean;
    thumbnail?: string;
    rooms?: any[];
  };
  const updatedAt = new Date().toISOString();
  const found = await db.collection('projects').findById(req.params.id);
  if (!found) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  await db.collection('projects').updateOne(req.params.id, { ...body, updatedAt });
  const updated = await db.collection('projects').findById(req.params.id);
  if (!updated) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json(project(updated));
});

// delete
router.delete('/:id', async (req, res) => {
  const deleted = await db.collection('projects').deleteOne(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json({ success: true });
});

export default router;