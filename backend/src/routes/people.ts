// src/routes/people.ts
import { Router } from 'express';
import { z } from 'zod';
import { Person } from '../models/person';
import { generatePdfFromHtml, renderPersonHtml } from '../utils/pdf';

const router = Router();

const createPersonSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  email: z.preprocess((v) => (typeof v === 'string' && v.trim() === '' ? undefined : v), z.string().email().optional()),
  phone: z.string().optional(),
  address: z.string().optional(),
  birthDate: z.string().optional()
});

router.post('/', async (req, res) => {
  try {
    const parsed = createPersonSchema.parse(req.body);
    const data: any = { ...parsed };
    if (data.birthDate) data.birthDate = new Date(data.birthDate);
    const person = new Person(data);
    const saved = await person.save();
    return res.status(201).json(saved);
  } catch (err: any) {
    console.error(err);
    if (err?.issues) return res.status(400).json({ message: 'Validation error', errors: err.issues });
    return res.status(500).json({ message: 'Server error', error: err?.message || err });
  }
});

router.get('/', async (_, res) => {
  const list = await Person.find().sort({ createdAt: -1 }).lean();
  res.json(list);
});

router.get('/:id/pdf', async (req, res) => {
  try {
    const person = await Person.findById(req.params.id).lean();
    if (!person) return res.status(404).json({ message: 'Person not found' });
    const html = renderPersonHtml(person);
    const buffer = await generatePdfFromHtml(html);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${(person.firstName || 'person')}.pdf"`);
    return res.send(buffer);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error generating PDF', error: err });
  }
});

export default router;