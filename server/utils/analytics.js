export const calculateHealthScore = (expenses, budget) => {
    if (!budget || budget === 0) return 0;
    
    const totalSpent = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    const budgetUsage = (totalSpent / budget) * 100;
    
    let score = 100;

    // Deduct for budget usage
    if (budgetUsage > 100) score -= 40;
    else if (budgetUsage > 80) score -= 20;
    else if (budgetUsage > 50) score -= 5;

    // Category balance (too much on one category)
    const categoryTotals = expenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
        return acc;
    }, {});

    Object.values(categoryTotals).forEach(amount => {
        if (amount > budget * 0.4) score -= 10; // More than 40% on one category
    });

    // Transaction frequency
    if (expenses.length > 50) score -= 5; // Possible impulsive spending

    return Math.max(score, 0);
};

export const detectPatterns = (expenses) => {
    const patterns = [];
    
    // Weekend vs Weekday
    const weekendSpent = expenses.filter(e => {
        const day = new Date(e.date).getDay();
        return day === 0 || day === 6;
    }).reduce((sum, e) => sum + parseFloat(e.amount), 0);

    const weekdaySpent = expenses.filter(e => {
        const day = new Date(e.date).getDay();
        return day !== 0 && day !== 6;
    }).reduce((sum, e) => sum + parseFloat(e.amount), 0);

    if (weekendSpent > weekdaySpent) {
        patterns.push("Your spending spikes significantly on weekends.");
    }

    // Frequent small expenses
    const smallExpenses = expenses.filter(e => parseFloat(e.amount) < 200);
    if (smallExpenses.length > 10) {
        patterns.push(`Frequent small expenses under ₹200 add up to ₹${smallExpenses.reduce((s, e) => s + parseFloat(e.amount), 0)}/month.`);
    }

    return patterns;
};
