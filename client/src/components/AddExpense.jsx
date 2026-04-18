import React, { useState } from 'react';
import { PlusCircle, IndianRupee, Tag, Calendar, FileText, ShieldAlert } from 'lucide-react';

const AddExpense = ({ onExpenseAdded, analytics }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Other', // Start with Other to encourage note-based auto-categorization
    date: new Date().toISOString().split('T')[0],
    note: ''
  });
  const [loading, setLoading] = useState(false);

  const categories = ['Food', 'Travel', 'Rent', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Transport', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onExpenseAdded(formData);
      setFormData({
        amount: '',
        category: 'Other',
        date: new Date().toISOString().split('T')[0],
        note: ''
      });
    } catch (error) {
      console.error('Error adding expense:', error);
    } finally {
      setLoading(false);
    }
  };

  const isOverSafeLimit = formData.amount && parseFloat(formData.amount) > analytics.dailySafeLimit;

  return (
    <div className="glass-panel card animate-fade-in" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <PlusCircle className="gradient-text" /> 
        <span className="gradient-text">Official Spend Registry</span>
      </h2>

      {isOverSafeLimit && (
        <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger-color)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--danger-color)', fontSize: '0.9rem' }}>
          <ShieldAlert size={20} />
          <span>Warning: This exceeds your Daily Safe Limit of ₹{Math.round(analytics.dailySafeLimit)}. Think twice!</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        <div style={{ position: 'relative' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Amount</label>
          <div style={{ position: 'relative' }}>
            <IndianRupee size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-color)' }} />
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="0.00"
              required
              step="0.01"
              style={{ paddingLeft: '38px' }}
            />
          </div>
        </div>

        <div>
            <label style={{ display: 'block', marginBottom: '0.2rem', color: 'var(--text-muted)' }}>Date</label>
            <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', display: 'block', marginBottom: '0.5rem' }}>Select past date to log missed expenses</span>
            <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-color)' }} />
                <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    style={{ paddingLeft: '38px' }}
                />
            </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Note / Smart Detection</label>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Try: "Dinner at Zomato" or "Uber ride"</span>
          <div style={{ position: 'relative' }}>
            <FileText size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--primary-color)' }} />
            <textarea
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              placeholder="What was this for?"
              rows="3"
              style={{ paddingLeft: '38px' }}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Manual Category (Overrides Smart)</label>
          <div style={{ position: 'relative' }}>
            <Tag size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-color)' }} />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              style={{ paddingLeft: '38px' }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '0.5rem' }}>
          {loading ? 'Recording...' : 'Record Transaction'}
        </button>
      </form>
    </div>
  );
};

export default AddExpense;
