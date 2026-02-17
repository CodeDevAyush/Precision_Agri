import React from 'react';

export default function LoadingSpinner({ size = 'default' }) {
  const dimensions = size === 'small' ? 18 : 40;
  const borderWidth = size === 'small' ? 2 : 4;

  const spinnerStyle = {
    display: 'inline-block',
    width: `${dimensions}px`,
    height: `${dimensions}px`,
    border: `${borderWidth}px solid #e5e7eb`,
    borderTop: `${borderWidth}px solid #2563eb`,
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    padding: size === 'small' ? '0' : '40px',
  };

  return (
    <div style={containerStyle}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <div style={spinnerStyle}></div>
      {size !== 'small' && <span style={{ color: '#6b7280', fontSize: '14px' }}>Analyzing data...</span>}
    </div>
  );
}
