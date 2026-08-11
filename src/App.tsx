import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ToolsDashboard } from './components/ToolsDashboard';

export const App: React.FC = () => {
  const [tab, setTab] = useState<'dashboard' | 'tools'>('dashboard');

  return (
    <div>
      <nav style={{ background: '#003366', color: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, fontSize: '20px' }}>TypeScript React Monolith</h1>
        <div>
          <button style={{ marginRight: '10px', background: tab === 'dashboard' ? '#0066cc' : 'transparent', color: '#fff', border: 'none', padding: '8px 16px', cursor: 'pointer' }} onClick={() => setTab('dashboard')}>Dashboard</button>
          <button style={{ background: tab === 'tools' ? '#0066cc' : 'transparent', color: '#fff', border: 'none', padding: '8px 16px', cursor: 'pointer' }} onClick={() => setTab('tools')}>Tools Engine</button>
        </div>
      </nav>
      <main>
        {tab === 'dashboard' ? <Dashboard /> : <ToolsDashboard />}
      </main>
    </div>
  );
};

export default App;
