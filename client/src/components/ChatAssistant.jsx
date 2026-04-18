import React, { useState } from 'react';
import { ShieldCheck, Send, User, Bot, Layout } from 'lucide-react';

const ChatAssistant = ({ analytics, expenses, goals }) => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your Minister of Finance Assistant. How can I help you optimize your wealth today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    
    // Rule-based logic engine
    setTimeout(() => {
        let response = "";
        const query = input.toLowerCase();
        
        // Helper to format currency
        const fmt = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

        // 1. Category-specific queries
        const categories = ['Food', 'Travel', 'Rent', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Transport'];
        const mentionedCategory = categories.find(cat => query.includes(cat.toLowerCase()));

        if (mentionedCategory) {
            const catSpent = expenses.filter(e => e.category === mentionedCategory)
                .reduce((sum, e) => sum + parseFloat(e.amount), 0);
            response = `Ministerial Audit: You have spent a total of ${fmt(catSpent)} on ${mentionedCategory} so far. ${catSpent > 5000 ? 'This seems like a high-priority area to optimize.' : 'Your spending here looks controlled.'}`;
        }
        // 2. Largest Expense Lookup
        else if (query.includes('big') || query.includes('highest') || query.includes('largest') || query.includes('most')) {
            const sorted = [...expenses].sort((a,b) => b.amount - a.amount);
            if (sorted[0]) {
                response = `Your largest recorded expense was ${fmt(sorted[0].amount)} for "${sorted[0].note || sorted[0].category}" on ${new Date(sorted[0].date).toLocaleDateString()}.`;
            } else {
                response = "I don't see any significant expenses in the registry yet.";
            }
        }
        // 3. Time-based Queries
        else if (query.includes('7 days') || query.includes('week')) {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            const weekSpent = expenses.filter(e => new Date(e.date) >= sevenDaysAgo)
                .reduce((sum, e) => sum + parseFloat(e.amount), 0);
            response = `In the last 7 days, your total outflow was ${fmt(weekSpent)}. ${weekSpent > 2000 ? 'You might want to check for impulsive purchases.' : 'Keep up this steady pace!'}`;
        }
        // 4. Goal-specific deep dive
        else if (query.includes('goal') || query.includes('save for')) {
            if (goals.length > 0) {
                const mainGoal = goals[0];
                const daysLeft = Math.max(Math.ceil((new Date(mainGoal.deadline) - new Date()) / (1000 * 60 * 60 * 24)), 1);
                const dailyTarget = (mainGoal.target_amount - mainGoal.current_amount) / daysLeft;
                response = `Focusing on "${mainGoal.name}"? You need exactly ${fmt(dailyTarget)}/day to reach your goal by ${new Date(mainGoal.deadline).toLocaleDateString()}. You are ${Math.round((mainGoal.current_amount/mainGoal.target_amount)*100)}% of the way there!`;
            } else {
                response = "You haven't set any ministerial goals yet. Head to the Goals tab to start planning your future!";
            }
        }
        // 5. Affordability logic (existing improved)
        else if (query.includes('afford') || query.includes('trip') || query.includes('buy')) {
            const dailyLimit = analytics.dailySafeLimit || 0;
            const totalGoalNeeds = goals.reduce((sum, g) => {
                const daysLeft = Math.max(Math.ceil((new Date(g.deadline) - new Date()) / (1000 * 60 * 60 * 24)), 1);
                return sum + ((g.target_amount - g.current_amount) / daysLeft);
            }, 0);

            if (dailyLimit > totalGoalNeeds + 1000) {
                response = `Based on your safe daily limit of ${fmt(dailyLimit)}, you HAVE the ministerial approval to afford this. After saving for goals, you still have breathing room.`;
            } else {
                response = `Ministerial Warning: You need ${fmt(totalGoalNeeds)}/day just to meet your goals. This purchase might derail your "${goals[0]?.name || 'savings'}" plan. I suggest waiting.`;
            }
        }
        // 6. Generic Health
        else if (query.includes('health') || query.includes('score')) {
            response = `Your Financial Health Score is ${analytics.healthScore}/100. ${analytics.healthScore > 70 ? 'The Ministry is pleased with your discipline!' : 'We need to tighten the budget in your high-spend categories.'}`;
        }
        else {
            response = "I can audit specific categories (e.g., 'How much on Food?'), find your biggest expense, or check if you can afford a purchase. What would you like to know?";
        }

        setMessages([...newMessages, { role: 'bot', text: response }]);
    }, 600);
    
    setInput('');
  };

  return (
    <div className="glass-panel card animate-fade-in" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
      <h3 className="gradient-text" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Bot size={24} /> Mini CFO Assistant
      </h3>

      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ 
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '80%',
            padding: '1rem',
            borderRadius: '16px',
            background: msg.role === 'user' ? 'var(--primary-color)' : 'var(--surface-hover)',
            color: msg.role === 'user' ? 'white' : 'var(--text-main)',
            border: msg.role === 'bot' ? '1px solid var(--glass-border)' : 'none'
          }}>
            {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
        <input 
          placeholder="Ask your Mini CFO..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1 }}
        />
        <button type="submit" className="btn-primary" style={{ padding: '0.8rem' }}><Send size={20} /></button>
      </form>
    </div>
  );
};

export default ChatAssistant;
