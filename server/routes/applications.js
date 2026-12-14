const express = require('express');
const Application = require('../models/Application');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all routes below
router.use(authMiddleware);

// GET /api/applications - get all applications for logged-in user
router.get('/', async (req, res) => {
  try {
    const list = await Application.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load applications.' });
  }
});

// POST /api/applications - create new application
router.post('/', async (req, res) => {
  try {
    const { company, role, status, appliedDate, notes } = req.body;

    if (!company || !role) {
      return res.status(400).json({ message: 'Company and role are required.' });
    }

    const created = await Application.create({
      userId: req.user.id,
      company,
      role,
      status: status || 'Applied',
      appliedDate: appliedDate || '',
      notes: notes || '',
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create application.' });
  }
});

// PUT /api/applications/:id - update application
router.put('/:id', async (req, res) => {
  try {
    const { company, role, status, appliedDate, notes } = req.body;

    const updated = await Application.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { company, role, status, appliedDate, notes },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update application.' });
  }
});

// DELETE /api/applications/:id - delete application
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    res.json({ message: 'Application deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete application.' });
  }
});

module.exports = router;
