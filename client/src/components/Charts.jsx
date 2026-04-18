import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const COLORS = ['#22c55e', '#10b981', '#059669', '#047857', '#065f46', '#064e3b', '#14532d', '#166534'];

const Charts = ({ categoryData, trendData }) => {
  // Format category data for PieChart
  const pieData = Object.entries(categoryData).map(([name, value]) => ({ name, value }));
  
  // Format trend data for LineChart
  const lineData = Object.entries(trendData).map(([name, value]) => ({ name, value }));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
      <div className="glass-panel card" style={{ height: '400px' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Category Breakdown</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--surface-color)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}
                itemStyle={{ color: 'var(--text-main)' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            No data yet
          </div>
        )}
      </div>

      <div className="glass-panel card" style={{ height: '400px' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Spending Trend</h3>
        {lineData.length > 0 ? (
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--surface-color)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}
                itemStyle={{ color: 'var(--text-main)' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="var(--primary-color)" 
                strokeWidth={3} 
                dot={{ fill: 'var(--primary-color)', r: 6 }}
                activeDot={{ r: 8, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            No data yet
          </div>
        )}
      </div>
    </div>
  );
};

export default Charts;
