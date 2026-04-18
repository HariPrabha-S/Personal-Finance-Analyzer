import express from 'express';
import db from '../config/db.js';

const router = express.Router();

// GET all goals
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM goals ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ADD a new goal
router.post('/', async (req, res) => {
    const { name, target_amount, current_amount, deadline } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO goals (name, target_amount, current_amount, deadline) VALUES (?, ?, ?, ?)',
            [name, target_amount, current_amount || 0, deadline]
        );
        res.status(201).json({ id: result.insertId, name, target_amount, current_amount, deadline });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE progress
router.patch('/:id/progress', async (req, res) => {
    const { amount } = req.body;
    try {
        await db.query('UPDATE goals SET current_amount = current_amount + ? WHERE id = ?', [amount, req.params.id]);
        res.json({ message: 'Progress updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE goal
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM goals WHERE id = ?', [req.params.id]);
        res.json({ message: 'Goal deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
