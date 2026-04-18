export const generateSmartSuggestions = (expenses, budget, analytics) => {
    const suggestions = [];
    const totalSpent = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    const percentUsed = budget > 0 ? (totalSpent / budget) * 100 : 0;
    
    // Budget Suggestions
    if (percentUsed > 80) {
        suggestions.push({
            type: 'warning',
            text: `Minister Alert: You've used ${Math.round(percentUsed)}% of your budget. Slow down spending!`
        });
    }

    // Specific Behavioral Suggestions
    const foodSpending = expenses.filter(e => e.category === 'Food')
        .reduce((sum, e) => sum + parseFloat(e.amount), 0);
    
    if (foodSpending > 5000) {
        suggestions.push({
            type: 'advice',
            text: `Ordering food frequently costs you ~₹${foodSpending}/month. Cooking at home could save you at least ₹2000.`
        });
    }

    // Overspending Alert (2x average)
    const categoryAvg = analytics.categoryTotals ? 
        Object.fromEntries(Object.entries(analytics.categoryTotals).map(([k, v]) => [k, v / expenses.filter(e => e.category === k).length])) 
        : {};

    const latestExpense = expenses[0];
    if (latestExpense && categoryAvg[latestExpense.category] && parseFloat(latestExpense.amount) > 2 * categoryAvg[latestExpense.category]) {
        suggestions.push({
            type: 'alert',
            text: `Wait! This ${latestExpense.category} expense of ₹${latestExpense.amount} is significantly higher than your usual pattern.`
        });
    }

    // Behavioral Nudge
    if (percentUsed > 60 && new Date().getDate() < 15) {
        suggestions.push({
            type: 'nudge',
            text: "It's not even mid-month and you've spent 60% of your budget. Do you really need that next purchase?"
        });
    }

    return suggestions;
};
