export const predictMonthEndSpending = (expenses) => {
    if (expenses.length === 0) return 0;

    const today = new Date();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const currentDay = today.getDate();
    
    // Sort expenses by date to get current month expenses
    const currentMonthExpenses = expenses.filter(e => {
        const d = new Date(e.date);
        return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    });

    const totalSpentThisMonth = currentMonthExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    const avgSpentPerDay = currentDay > 0 ? totalSpentThisMonth / currentDay : 0;

    return Math.round(avgSpentPerDay * daysInMonth);
};

export const calculateStreaks = (expenses) => {
    if (expenses.length === 0) return 0;

    // Get unique dates with spending
    const spentDates = new Set(expenses.map(e => new Date(e.date).toDateString()));
    
    let streak = 0;
    const today = new Date();
    let tempDate = new Date(today);

    // Check backwards from today
    while (true) {
        if (!spentDates.has(tempDate.toDateString())) {
            streak++;
            tempDate.setDate(tempDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
};
