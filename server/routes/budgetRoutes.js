import express from 'express';
import db from '../config/db.js';

const router = express.Router();

// GET current budget
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM budgets ORDER BY created_at DESC LIMIT 1');
        res.json(rows[0] || { amount: 0 });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// SET/UPDATE budget
router.post('/', async (req, res) => {
    const { amount, month_year } = req.body;
    try {
        // Use UPSERT logic (INSERT ... ON DUPLICATE KEY UPDATE)
        await db.query(
            'INSERT INTO budgets (amount, month_year) VALUES (?, ?) ON DUPLICATE KEY UPDATE amount = VALUES(amount)',
            [amount, month_year]
        );
        res.json({ message: 'Budget updated', amount, month_year });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
