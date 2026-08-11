import React from 'react';
import { calculateSubtotal, calculateDiscount } from '../utilities/order-calculation';
import { ValidationUtility } from '../utilities/validation';
import { PricingService } from '../services/pricing.service';

export const ToolsDashboard: React.FC = () => {
  const items = [{ id: '1', price: 50, quantity: 2 }];
  const subtotal = calculateSubtotal(items);
  const discount = calculateDiscount(subtotal, 10);
  const tiered = PricingService.calculateTier(120, 50, 'GOLD');
  const validEmail = ValidationUtility.isValidEmail('dev@react.org');

  return (
    <div style={{ padding: '20px' }}>
      <h2>Connected Tools Execution Engine</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
        <div style={{ background: '#fff', padding: '15px', borderLeft: '4px solid #0066cc' }}>
          <h3>fast-check & stryker</h3>
          <p>Subtotal: ${subtotal}, Discount: ${discount}</p>
        </div>
        <div style={{ background: '#fff', padding: '15px', borderLeft: '4px solid #0066cc' }}>
          <h3>vitest</h3>
          <p>Valid Email: {validEmail ? 'YES' : 'NO'}</p>
        </div>
        <div style={{ background: '#fff', padding: '15px', borderLeft: '4px solid #0066cc' }}>
          <h3>lizard & sonarjs</h3>
          <p>Gold Price: ${tiered}</p>
        </div>
      </div>
    </div>
  );
};
