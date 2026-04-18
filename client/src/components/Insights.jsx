import React from 'react';
import { Lightbulb, AlertTriangle, TrendingDown, Target, ShieldAlert, Award } from 'lucide-react';

const Insights = ({ analytics, expenses }) => {
  const { healthScore = 0, suggestions = [], count = 0, budget = 0 } = analytics;

  // Gamification: Badges
  const badges = [];
  if (healthScore > 85) badges.push({ name: 'Budget Master', icon: <Award color="#fbbf24" />, desc: 'Outstanding spending discipline!' });
  if (count > 0 && healthScore > 70) badges.push({ name: 'Smart Saver', icon: <Target color="#22c55e" />, desc: 'Consistent wealth builder.' });
  if (budget > 0 && healthScore > 60) badges.push({ name: 'Responsible Minister', icon: <ShieldAlert color="#60a5fa" />, desc: 'Proactive finance planning.' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Gamification: Badges */}
      <div className="glass-panel card animate-fade-in">
        <h3 className="gradient-text" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={24} /> Official Ministerial Badges
        </h3>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {badges.length > 0 ? badges.map((b, i) => (
            <div key={i} style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '8px',
                padding: '1rem',
                background: 'var(--surface-hover)',
                borderRadius: '20px',
                border: '1px solid var(--glass-border)',
                width: '140px',
                textAlign: 'center'
            }}>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                    {b.icon}
                </div>
                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{b.name}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{b.desc}</span>
            </div>
          )) : (
            <p style={{ color: 'var(--text-muted)' }}>Achieve a health score of 60+ to earn badges!</p>
          )}
        </div>
      </div>

      <div className="glass-panel card h-full animate-fade-in">
        <h3 className="gradient-text" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lightbulb size={24} /> Ministerial Directives
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {suggestions.length > 0 ? suggestions.map((s, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              gap: '12px', 
              padding: '1.2rem', 
              background: 'var(--surface-hover)', 
              borderRadius: '20px',
              border: '1px solid var(--glass-border)',
              alignItems: 'center',
              borderLeft: s.type === 'warning' ? '4px solid var(--danger-color)' : '4px solid var(--primary-color)'
            }}>
              <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                {s.type === 'warning' ? <AlertTriangle size={20} color="var(--danger-color)" /> : <Lightbulb size={20} color="var(--primary-color)" />}
              </div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.4' }}>{s.text}</p>
            </div>
          )) : (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No directives today. You are managing your finances perfectly!
            </div>
          )}

          {/* Static Savings Tip */}
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            padding: '1.2rem', 
            background: 'var(--surface-hover)', 
            borderRadius: '20px',
            border: '1px solid var(--glass-border)',
            alignItems: 'center',
            opacity: 0.8
          }}>
            <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
              <ShieldAlert size={20} color="#60a5fa" />
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Universal Directive: The 50/30/20 rule is your foundation. 50% for Needs, 30% for Wants, 20% for Debt/Savings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
