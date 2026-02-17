import React, { useState, useEffect } from 'react';

function getColor(value) {
  if (value < 40) return '#22c55e';
  if (value < 70) return '#f97316';
  return '#ef4444';
}

export default function CircularGauge({ value, label }) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    setAnimatedValue(0);
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const size = 140;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedValue / 100) * circumference;
  const color = getColor(value);

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
  };

  const svgStyle = {
    transform: 'rotate(-90deg)',
  };

  const trackStyle = {
    fill: 'none',
    stroke: '#e5e7eb',
    strokeWidth: strokeWidth,
  };

  const progressStyle = {
    fill: 'none',
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: 'round',
    strokeDasharray: circumference,
    strokeDashoffset: offset,
    transition: 'stroke-dashoffset 1s ease-out, stroke 0.3s ease',
  };

  const textContainerStyle = {
    position: 'absolute',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: size,
    height: size,
  };

  const valueStyle = {
    fontSize: '28px',
    fontWeight: '700',
    color: color,
    transition: 'color 0.3s ease',
  };

  const unitStyle = {
    fontSize: '14px',
    color: '#6b7280',
  };

  const labelStyle = {
    marginTop: '12px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  };

  const wrapperStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div style={containerStyle}>
      <div style={wrapperStyle}>
        <svg width={size} height={size} style={svgStyle}>
          <circle
            style={trackStyle}
            cx={size / 2}
            cy={size / 2}
            r={radius}
          />
          <circle
            style={progressStyle}
            cx={size / 2}
            cy={size / 2}
            r={radius}
          />
        </svg>
        <div style={textContainerStyle}>
          <span style={valueStyle}>{Math.round(animatedValue)}</span>
          <span style={unitStyle}>%</span>
        </div>
      </div>
      <span style={labelStyle}>{label}</span>
    </div>
  );
}
