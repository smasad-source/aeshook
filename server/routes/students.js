import express from 'express';
import db, { findAll, findById, create, update, remove } from '../database.js';

const router = express.Router();

// Get all students
router.get('/', (req, res) => {
  try {
    const students = findAll('students').map(s => {
      const classData = findById('classes', s.class_id);
      return { ...s, class_name: classData?.name, section: classData?.section };
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single student
router.get('/:id', (req, res) => {
  try {
    const student = findById('students', req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    const classData = findById('classes', student.class_id);
    res.json({ ...student, class_name: classData?.name, section: classData?.section });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create student
router.post('/', (req, res) => {
  try {
    const {
      first_name, last_name, roll_no, class_id, date_of_birth,
      gender, email, phone, address, guardian_name, guardian_phone,
      admission_date, status
    } = req.body;
    
    const result = create('students', {
      first_name, last_name, roll_no, class_id: parseInt(class_id), date_of_birth,
      gender, email, phone, address, guardian_name, guardian_phone,
      admission_date, status: status || 'active'
    });
    
    res.status(201).json({ id: result.id, message: 'Student created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update student
router.put('/:id', (req, res) => {
  try {
    const {
      first_name, last_name, roll_no, class_id, date_of_birth,
      gender, email, phone, address, guardian_name, guardian_phone,
      admission_date, status
    } = req.body;
    
    update('students', req.params.id, {
      first_name, last_name, roll_no, class_id: parseInt(class_id), date_of_birth,
      gender, email, phone, address, guardian_name, guardian_phone,
      admission_date, status
    });
    
    res.json({ message: 'Student updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete student
router.delete('/:id', (req, res) => {
  try {
    remove('students', req.params.id);
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
