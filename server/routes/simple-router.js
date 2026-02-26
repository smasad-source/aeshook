// Simplified route files using helper functions
import express from 'express';
import { findAll, findById, create, update, remove } from '../database.js';

const createSimpleRouter = (collection) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    try {
      const items = findAll(collection);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  router.get('/:id', (req, res) => {
    try {
      const item = findById(collection, req.params.id);
      if (!item) return res.status(404).json({ error: 'Not found' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  router.post('/', (req, res) => {
    try {
      const result = create(collection, req.body);
      res.status(201).json({ id: result.id, message: 'Created successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  router.put('/:id', (req, res) => {
    try {
      update(collection, req.params.id, req.body);
      res.json({ message: 'Updated successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  router.delete('/:id', (req, res) => {
    try {
      remove(collection, req.params.id);
      res.json({ message: 'Deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};

export default createSimpleRouter;
