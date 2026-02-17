import React, { useState, useEffect } from 'react';

const containerStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  textAlign: 'center',
};

const iconContainerStyle = {
  width: '64px',
  height: '64px',
  backgroundColor: '#ecfdf5',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 16px',
  fontSize: '28px',
};

const labelStyle = {
  fontSize: '14px',
  color: '#6b7280',
  marginBottom: '8px',
};

const valueContainerStyle = {
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'center',
  gap: '8px',
};

const valueStyle = {
  fontSize: '48px',
  fontWeight: '800',
  color: '#059669',
  lineHeight: '1',
};

const unitStyle = {
  fontSize: '18px',
  fontWeight: '500',
  color: '#6b7280',
};

export default function YieldCard({ value }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    setDisplayValue(0);
    let start = 0;
    const end = value;
    const duration = 1000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div style={containerStyle}>
      <div style={iconContainerStyle}>🌾</div>
      <div style={labelStyle}>Estimated Yield (tons/hectare)</div>
      <div style={valueContainerStyle}>
        <span style={valueStyle}>{displayValue.toFixed(2)}</span>
        <span style={unitStyle}>t/ha</span>
      </div>
    </div>
  );
}
