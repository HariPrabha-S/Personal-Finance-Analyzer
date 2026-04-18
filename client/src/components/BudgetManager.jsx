import React, { useState } from 'react';
import { ShieldAlert, IndianRupee } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

const BudgetManager = ({ currentBudget, totalSpent, onBudgetUpdate }) => {
  const [amount, setAmount] = useState(currentBudget || '');
  const [loading, setLoading] = useState(false);

  // Sync state if prop changes
  React.useEffect(() => {
    if (currentBudget) setAmount(currentBudget);
  }, [currentBudget]);

  const monthYear = new Date().toISOString().slice(0, 7); // Format: 'YYYY-MM'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/budgets', { amount, month_year: monthYear });
      onBudgetUpdate();
    } catch (error) {
      console.error('Error updating budget:', error);
    } finally {
      setLoading(false);
    }
  };

  const percentUsed = currentBudget > 0 ? (totalSpent / currentBudget) * 100 : 0;
  
  return (
    <div className="glass-panel card animate-fade-in">
      <h3 className="gradient-text" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <ShieldAlert size={24} /> Budget Controller
      </h3>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <IndianRupee size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-color)' }} />
          <input 
            type="number" 
            placeholder="Set Monthly Budget (₹)" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ paddingLeft: '38px' }}
            required
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Setting...' : 'Set Monthly Budget'}
        </button>
      </form>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-1.5rem', marginBottom: '1.5rem' }}>
        * This budget will be active for <strong>{monthYear.replace('-', ' ')}</strong>
      </p>

      {currentBudget > 0 && (
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Usage: {Math.round(percentUsed)}%</span>
            <span style={{ fontWeight: '600' }}>₹{Math.round(totalSpent)} / ₹{currentBudget}</span>
          </div>
          <div style={{ height: '12px', background: 'var(--bg-color)', borderRadius: '6px', overflow: 'hidden' }}>
            <div 
              style={{ 
                height: '100%', 
                width: `${Math.min(percentUsed, 100)}%`, 
                background: percentUsed > 90 ? 'var(--danger-color)' : (percentUsed > 70 ? '#fbbf24' : 'var(--primary-color)'), 
                transition: 'width 0.5s ease',
                boxShadow: '0 0 10px rgba(34, 197, 94, 0.4)'
              }} 
            />
          </div>
          
          {percentUsed > 80 && (
            <div style={{ marginTop: '1rem', padding: '0.8rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger-color)', borderRadius: '12px', color: 'var(--danger-color)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={18} /> Slow down! You've used over 80% of your budget.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BudgetManager;
