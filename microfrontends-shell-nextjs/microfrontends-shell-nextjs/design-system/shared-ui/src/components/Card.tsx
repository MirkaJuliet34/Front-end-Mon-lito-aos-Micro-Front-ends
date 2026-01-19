import React from 'react';

/**
 * @description Design System - Card Component
 * Biblioteca de UI agnóstica e desacoplada, consumida por múltiplos MFEs.
 */
export const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ 
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)', 
    padding: '16px', 
    backgroundColor: '#fff',
    borderRadius: '4px'
  }}>
    <h4 style={{ marginTop: 0 }}>{title}</h4>
    {children}
  </div>
);
