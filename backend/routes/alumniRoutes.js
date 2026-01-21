const express = require('express');
const router = express.Router();
const Alumni = require('../models/Alumni');
const auth = require('../middleware/authMiddleware');

// Get all verified alumni (Public)
router.get('/', async (req, res) => {
    try {
        const alumni = await Alumni.find({ verified: true }).sort({ createdAt: -1 });
        res.json(alumni);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Admin: Get all alumni (Verified + Unverified)
// Note: Using a different path or query param? Requirement says "GET /api/alumni -> Public".
// Admin usually needs to see all. Creating /api/alumni/admin or handled by query param if auth?
// Let's create `GET /api/alumni/all` for admin to fetch everything.
router.get('/all', auth, async (req, res) => {
    try {
        const alumni = await Alumni.find().sort({ createdAt: -1 });
        res.json(alumni);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Admin: Add alumni
router.post('/', auth, async (req, res) => {
    try {
        const newAlumni = new Alumni({
            ...req.body,
            verified: req.body.verified || false // Default unverified unless specified
        });
        const alumni = await newAlumni.save();
        res.json(alumni);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Admin: Update/Verify
router.put('/:id', auth, async (req, res) => {
    try {
        const alumni = await Alumni.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(alumni);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Admin: Delete
router.delete('/:id', auth, async (req, res) => {
    try {
        await Alumni.findByIdAndDelete(req.params.id);
        res.json({ message: 'Alumni removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Public: Register as Alumni
router.post('/register', async (req, res) => {
    try {
        const newAlumni = new Alumni({
            ...req.body,
            batch: req.body.passingYear, // Sync batch with passingYear
            verified: false
        });
        const alumni = await newAlumni.save();
        res.status(201).json(alumni);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
