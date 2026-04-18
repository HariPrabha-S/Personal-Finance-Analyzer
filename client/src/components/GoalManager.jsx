import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, Plus, Trash2 } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

const GoalManager = () => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState({ name: '', target_amount: '', deadline: '' });

  const fetchGoals = async () => {
    const res = await api.get('/goals');
    setGoals(res.data);
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleAddGoal = async (e) => {
    e.preventDefault();
    await api.post('/goals', newGoal);
    setNewGoal({ name: '', target_amount: '', deadline: '' });
    fetchGoals();
  };

  const handleUpdateProgress = async (id, amount) => {
    await api.patch(`/goals/${id}/progress`, { amount });
    fetchGoals();
  };

  const handleDeleteGoal = async (id) => {
    if (window.confirm('Delete this goal?')) {
      await api.delete(`/goals/${id}`);
      fetchGoals();
    }
  };

  return (
    <div className="glass-panel card animate-fade-in">
      <h3 className="gradient-text" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Target size={24} /> Goal-Based Saving
      </h3>

      <form onSubmit={handleAddGoal} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          placeholder="What are you saving for?" 
          value={newGoal.name}
          onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
          required
        />
        <input 
          type="number" 
          placeholder="Target Amount (₹)" 
          value={newGoal.target_amount}
          onChange={(e) => setNewGoal({...newGoal, target_amount: e.target.value})}
          required
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target Date (Deadline)</span>
          <input 
            type="date" 
            value={newGoal.deadline}
            onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="btn-primary" style={{ padding: '0.8rem' }}><Plus size={20} /></button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {goals.map(goal => {
          const progress = (goal.current_amount / goal.target_amount) * 100;
          return (
            <div key={goal.id} className="glass-panel" style={{ padding: '1rem', background: 'var(--surface-hover)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: '600' }}>{goal.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>₹{goal.current_amount} / ₹{goal.target_amount}</span>
              </div>
              <div style={{ height: '8px', background: 'var(--bg-color)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
                <div style={{ height: '100%', width: `${Math.min(progress, 100)}%`, background: 'var(--primary-color)', transition: 'width 0.5s ease' }} />
              </div>
              
              <div style={{ padding: '0.8rem', background: 'var(--bg-color)', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                {(() => {
                  const today = new Date();
                  const deadline = new Date(goal.deadline);
                  const daysRemaining = Math.max(Math.ceil((deadline - today) / (1000 * 60 * 60 * 24)), 1);
                  const amountRemaining = Math.max(goal.target_amount - goal.current_amount, 0);
                  const dailyTarget = amountRemaining / daysRemaining;

                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>
                         Ministerial Directive: Save ₹{Math.ceil(dailyTarget)}/day to reach your goal.
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>
                         Timeline: {daysRemaining} days left until your Target Date.
                      </span>
                    </div>
                  );
                })()}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => handleUpdateProgress(goal.id, 500)}
                  style={{ fontSize: '0.8rem', background: 'var(--bg-color)', color: 'var(--primary-color)', border: '1px solid var(--primary-color)' }}
                >
                  +₹500
                </button>
                <button 
                  onClick={() => handleDeleteGoal(goal.id)}
                  style={{ marginLeft: 'auto', background: 'transparent', color: 'var(--danger-color)' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GoalManager;
