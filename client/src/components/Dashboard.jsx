import React from 'react';
import { Wallet, TrendingUp, Calendar, Trash2, ShieldCheck, Zap, Activity } from 'lucide-react';

const Dashboard = ({ analytics, expenses, onDeleteExpense }) => {
  const { 
    totalSpending = 0, 
    monthlySpending = {}, 
    count = 0, 
    dailySafeLimit = 0,
    healthScore = 0,
    predictedMonthEnd = 0,
    streak = 0,
    patterns = [],
    suggestions = []
  } = analytics;

  const currentMonth = new Date().toLocaleString('default', { month: 'short' });
  const thisMonthTotal = monthlySpending[currentMonth] || 0;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);
  };

  const getHealthColor = (score) => {
    if (score > 80) return '#22c55e';
    if (score > 50) return '#fbbf24';
    return '#ef4444';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Alert Notification Center */}
      {suggestions.filter(s => s.type === 'alert' || s.type === 'warning').length > 0 && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {suggestions.filter(s => s.type === 'alert' || s.type === 'warning').map((s, i) => (
            <div key={i} style={{ 
              padding: '1.2rem', 
              background: 'rgba(239, 68, 68, 0.1)', 
              border: '1px solid var(--danger-color)', 
              borderRadius: '20px', 
              color: 'var(--danger-color)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              boxShadow: '0 0 20px rgba(239, 68, 68, 0.1)'
            }}>
              <ShieldCheck size={24} />
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '2px' }}>Ministerial Alert</strong>
                <span style={{ fontSize: '0.95rem' }}>{s.text}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Minister Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel card animate-fade-in" style={{ borderLeft: `6px solid ${getHealthColor(healthScore)}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Financial Health</span>
            <ShieldCheck style={{ color: getHealthColor(healthScore) }} />
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{healthScore}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/100</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            {healthScore > 80 ? 'Minister Status: Excellent' : (healthScore > 50 ? 'Minister Status: Stable' : 'Minister Status: Warning')}
          </p>
        </div>

        <div className="glass-panel card animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Safe Daily Limit</span>
            <Zap className="gradient-text" />
          </div>
          <h2 style={{ fontSize: '2rem' }}>{formatCurrency(dailySafeLimit)}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Spend no more than this per day</p>
        </div>

        <div className="glass-panel card animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Prediction (EOM)</span>
            <Activity className="gradient-text" />
          </div>
          <h2 style={{ fontSize: '2rem' }}>{formatCurrency(predictedMonthEnd)}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>At your current spending rate</p>
        </div>

        <div className="glass-panel card animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>No-Spend Streak</span>
            <TrendingUp className="gradient-text" />
          </div>
          <h2 style={{ fontSize: '2rem' }}>{streak} Days</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Keep it up, Saver!</p>
        </div>
      </div>

      {/* Pattern Insights */}
      {patterns.length > 0 && (
        <div className="glass-panel card animate-fade-in" style={{ background: 'rgba(34, 197, 94, 0.05)' }}>
          <h3 className="gradient-text" style={{ marginBottom: '1rem' }}>Behavioral Patterns</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {patterns.map((p, i) => (
              <div key={i} style={{ padding: '0.8rem 1.2rem', background: 'var(--surface-hover)', borderRadius: '12px', border: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>
                💡 {p}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Standard Stats & Transactions remain similar but styled for Minister */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel card animate-fade-in" style={{ opacity: 0.8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Total Spent</span>
            <Wallet size={18} />
          </div>
          <h3 style={{ fontSize: '1.5rem' }}>{formatCurrency(totalSpending)}</h3>
        </div>
        <div className="glass-panel card animate-fade-in" style={{ opacity: 0.8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Avg/Trans.</span>
            <TrendingUp size={18} />
          </div>
          <h3 style={{ fontSize: '1.5rem' }}>{formatCurrency(count > 0 ? totalSpending / count : 0)}</h3>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="glass-panel card animate-fade-in">
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Official Registry</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Date</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Category</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Amount</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Note</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.slice(0, 10).map((exp) => (
                <tr key={exp.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '1rem' }}>{new Date(exp.date).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '4px 10px', 
                      borderRadius: '8px', 
                      background: 'var(--surface-hover)', 
                      fontSize: '0.85rem',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--primary-color)'
                    }}>
                      {exp.category}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontWeight: '600' }}>{formatCurrency(exp.amount)}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{exp.note}</td>
                  <td style={{ padding: '1rem' }}>
                    <button 
                      onClick={() => onDeleteExpense(exp.id)}
                      style={{ padding: '6px', background: 'transparent', color: 'var(--danger-color)', opacity: 0.7 }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
