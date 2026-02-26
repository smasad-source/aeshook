import express from 'express';
import { findAll, findById, create, update, remove } from '../database.js';

const router = express.Router();

// Get all classes
router.get('/', (req, res) => {
  try {
    const classes = findAll('classes');
    res.json(classes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single class
router.get('/:id', (req, res) => {
  try {
    const classData = findById('classes', req.params.id);
    if (!classData) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json(classData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create class
router.post('/', (req, res) => {
  try {
    const { name, section, capacity } = req.body;
    const result = create('classes', { name, section, capacity: parseInt(capacity) });
    res.status(201).json({ id: result.id, message: 'Class created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update class
router.put('/:id', (req, res) => {
  try {
    const { name, section, capacity } = req.body;
    update('classes', req.params.id, { name, section, capacity: parseInt(capacity) });
    res.json({ message: 'Class updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete class
router.delete('/:id', (req, res) => {
  try {
    remove('classes', req.params.id);
    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
