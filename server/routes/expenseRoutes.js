import express from 'express';
import db from '../config/db.js';
import { calculateHealthScore, detectPatterns } from '../utils/analytics.js';
import { generateSmartSuggestions } from '../utils/suggestions.js';
import { predictMonthEndSpending, calculateStreaks } from '../utils/predictions.js';


const router = express.Router();

// SMART CATEGORIZATION HELPER
const autoCategorize = (text) => {
    const textLower = text.toLowerCase();
    const mappings = {
        food: ['swiggy', 'zomato', 'restaurant', 'mcdonalds', 'kfc', 'starbucks', 'grocery', 'blinkit', 'zepto'],
        travel: ['uber', 'ola', 'auto', 'petrol', 'diesel', 'irctc', 'flight', 'indigo', 'bus'],
        rent: ['rent', 'landlord', 'pg'],
        utilities: ['electricity', 'water', 'gas', 'recharge', 'wifi', 'jio', 'airtel'],
        entertainment: ['netflix', 'prime', 'theatre', 'movie', 'gaming', 'steam'],
        shopping: ['amazon', 'flipkart', 'myntra', 'mall'],
        health: ['hospital', 'pharmacy', 'medicine', 'gym', 'fitness']
    };

    for (const [category, keywords] of Object.entries(mappings)) {
        if (keywords.some(kw => textLower.includes(kw))) {
            return category.charAt(0).toUpperCase() + category.slice(1);
        }
    }
    return 'Other';
};

// GET all expenses
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM expenses ORDER BY date DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new expense with smart categorization
router.post('/', async (req, res) => {
    let { amount, category, date, note } = req.body;
    
    // Auto-categorize if "note" is provided and category is not manually picked or is 'Other'
    const original_text = note || '';
    if ((!category || category === 'Other') && original_text) {
        category = autoCategorize(original_text);
    }

    try {
        const [result] = await db.query(
            'INSERT INTO expenses (amount, category, date, note, original_text) VALUES (?, ?, ?, ?, ?)',
            [amount, category || 'Other', date, note, original_text]
        );
        res.status(201).json({ id: result.insertId, amount, category, date, note });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM expenses WHERE id = ?', [req.params.id]);
        res.json({ message: 'Expense deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ANALYTICS & SMART INSIGHTS
router.get('/analytics', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM expenses');
        const [budgets] = await db.query('SELECT * FROM budgets ORDER BY created_at DESC LIMIT 1');
        const budget = budgets[0] ? parseFloat(budgets[0].amount) : 0;

        // Basics
        const totalSpending = rows.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
        
        // Category Totals
        const categoryTotals = rows.reduce((acc, exp) => {
            acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
            return acc;
        }, {});

        // Monthly Spending
        const monthlySpending = rows.reduce((acc, exp) => {
            const month = new Date(exp.date).toLocaleString('default', { month: 'short' });
            acc[month] = (acc[month] || 0) + parseFloat(exp.amount);
            return acc;
        }, {});

        // Smart Logic Calculations
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const currentDay = today.getDate();
        const remainingDays = Math.max(daysInMonth - currentDay, 1);
        const remainingBudget = Math.max(budget - totalSpending, 0);
        const dailySafeLimit = remainingBudget / remainingDays;

        const healthScore = calculateHealthScore(rows, budget);
        const patterns = detectPatterns(rows);
        const predictedMonthEnd = predictMonthEndSpending(rows);
        const suggestions = generateSmartSuggestions(rows, budget, { categoryTotals });
        const streak = calculateStreaks(rows);

        res.json({
            totalSpending,
            categoryTotals,
            monthlySpending,
            count: rows.length,
            budget,
            dailySafeLimit,
            healthScore,
            patterns,
            predictedMonthEnd,
            suggestions,
            streak
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
