import React from 'react';
import { formatCurrency } from '../utilities/formatting';

export const Dashboard: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>React Application Dashboard</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ background: '#fff', padding: '15px', borderRadius: '8px', flex: 1 }}>
          <h3>Total Sales</h3>
          <p>{formatCurrency(12500)}</p>
        </div>
      </div>
    </div>
  );
};
