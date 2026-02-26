import express from 'express';
import { findAll, findById, create, update, remove } from '../database.js';

const router = express.Router();

// Get all subjects
router.get('/', (req, res) => {
  try {
    const subjects = findAll('subjects');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single subject
router.get('/:id', (req, res) => {
  try {
    const subject = findById('subjects', req.params.id);
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create subject
router.post('/', (req, res) => {
  try {
    const { name, code, description } = req.body;
    const result = create('subjects', { name, code, description });
    res.status(201).json({ id: result.id, message: 'Subject created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update subject
router.put('/:id', (req, res) => {
  try {
    const { name, code, description } = req.body;
    update('subjects', req.params.id, { name, code, description });
    res.json({ message: 'Subject updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete subject
router.delete('/:id', (req, res) => {
  try {
    remove('subjects', req.params.id);
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
