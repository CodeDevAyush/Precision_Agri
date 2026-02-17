import React, { useState, useEffect } from 'react';

function getColor(value) {
  if (value < 40) return '#22c55e';
  if (value < 70) return '#f97316';
  return '#ef4444';
}

const containerStyle = {
  marginBottom: '20px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontWeight: '600',
  color: '#374151',
};

const trackStyle = {
  width: '100%',
  height: '24px',
  backgroundColor: '#e5e7eb',
  borderRadius: '12px',
  overflow: 'hidden',
};

const valueStyle = {
  marginTop: '6px',
  fontSize: '14px',
  color: '#6b7280',
  textAlign: 'right',
};

export default function RiskMeter({ label, value }) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    setAnimatedValue(0);
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 50);
    return () => clearTimeout(timer);
  }, [value]);

  const barStyle = {
    width: `${animatedValue}%`,
    height: '100%',
    backgroundColor: getColor(value),
    borderRadius: '12px',
    transition: 'width 0.8s ease-out, background-color 0.3s ease',
  };

  return (
    <div style={containerStyle}>
      <span style={labelStyle}>{label}</span>
      <div style={trackStyle}>
        <div style={barStyle}></div>
      </div>
      <div style={valueStyle}>{value.toFixed(1)}%</div>
    </div>
  );
}
