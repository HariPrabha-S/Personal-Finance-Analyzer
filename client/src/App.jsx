import React, { useState, useEffect } from 'react';
import { getExpenses, addExpense, deleteExpense, getAnalytics } from './utils/api';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import Charts from './components/Charts';
import Insights from './components/Insights';
import BudgetManager from './components/BudgetManager';
import GoalManager from './components/GoalManager';
import ChatAssistant from './components/ChatAssistant';
import { Download, LayoutDashboard, Plus, PieChart, Lightbulb, ShieldAlert, Target, MessageSquare } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import axios from 'axios';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [{ data: expData }, { data: anaData }, { data: goalData }] = await Promise.all([
        getExpenses(), 
        getAnalytics(),
        axios.get('http://localhost:5000/api/goals')
      ]);
      setExpenses(expData);
      setAnalytics(anaData);
      setGoals(goalData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddExpense = async (data) => {
    await addExpense(data);
    await fetchData();
    setActiveTab('dashboard');
  };

  const handleDeleteExpense = async (id) => {
    if (window.confirm('Strike this from the official record?')) {
      await deleteExpense(id);
      await fetchData();
    }
  };

  const downloadReport = async () => {
    const element = document.getElementById('report-content');
    const canvas = await html2canvas(element, { 
      backgroundColor: '#050805',
      scale: 2
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('minister-finance-report.pdf');
  };

  return (
    <div className="app-container">
      <nav className="nav-bar animate-fade-in">
        <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: '800', letterSpacing: '-1px' }}>Finance Minister</h1>
        <div className="nav-links glass-panel" style={{ padding: '0.5rem 1rem', borderRadius: '100px', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')} style={{ background: 'transparent' }}>
            <LayoutDashboard size={18} />
          </button>
          <button className={`nav-link ${activeTab === 'charts' ? 'active' : ''}`} onClick={() => setActiveTab('charts')} style={{ background: 'transparent' }}>
            <PieChart size={18} />
          </button>
          <button className={`nav-link ${activeTab === 'budget' ? 'active' : ''}`} onClick={() => setActiveTab('budget')} style={{ background: 'transparent' }}>
            <ShieldAlert size={18} />
          </button>
          <button className={`nav-link ${activeTab === 'goals' ? 'active' : ''}`} onClick={() => setActiveTab('goals')} style={{ background: 'transparent' }}>
            <Target size={18} />
          </button>
          <button className={`nav-link ${activeTab === 'insights' ? 'active' : ''}`} onClick={() => setActiveTab('insights')} style={{ background: 'transparent' }}>
            <Lightbulb size={18} />
          </button>
          <button className={`nav-link ${activeTab === 'assistant' ? 'active' : ''}`} onClick={() => setActiveTab('assistant')} style={{ background: 'transparent' }}>
            <MessageSquare size={18} aria-label="Mini CFO Assistant" />
          </button>
        </div>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button className="btn-primary" onClick={() => setActiveTab('add')} style={{ borderRadius: '100px', padding: '0.8rem' }}>
            <Plus size={24} />
          </button>
          <button 
            onClick={downloadReport}
            style={{ background: 'var(--surface-hover)', color: 'white', borderRadius: '100px', border: '1px solid var(--glass-border)' }}
          >
            <Download size={20} />
          </button>
        </div>
      </nav>

      <main id="report-content">
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
            <div className="gradient-text" style={{ fontSize: '1.2rem' }}>Consulting Ministerial Archives...</div>
          </div>
        ) : (
          <div className="animate-fade-in">
            {activeTab === 'dashboard' && (
              <Dashboard 
                analytics={analytics} 
                expenses={expenses} 
                onDeleteExpense={handleDeleteExpense} 
              />
            )}
            {activeTab === 'add' && (
              <AddExpense onExpenseAdded={handleAddExpense} analytics={analytics} />
            )}
            {activeTab === 'charts' && (
              <Charts 
                categoryData={analytics.categoryTotals || {}} 
                trendData={analytics.monthlySpending || {}} 
              />
            )}
            {activeTab === 'insights' && (
              <Insights analytics={analytics} expenses={expenses} />
            )}
            {activeTab === 'budget' && (
              <BudgetManager 
                currentBudget={analytics.budget} 
                totalSpent={analytics.totalSpending} 
                onBudgetUpdate={fetchData} 
              />
            )}
            {activeTab === 'goals' && (
              <GoalManager />
            )}
            {activeTab === 'assistant' && (
                <ChatAssistant analytics={analytics} expenses={expenses} goals={goals} />
            )}
          </div>
        )}
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', paddingBottom: '3rem', opacity: 0.6 }}>
        Finance Minister Protocol &bull; Intelligence in Wealth &bull; 2026
      </footer>
    </div>
  );
}

export default App;
