import React from 'react';
import RiskMeter from './RiskMeter.jsx';

const containerStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  marginTop: '24px',
};

const titleStyle = {
  fontSize: '20px',
  fontWeight: '700',
  color: '#1f2937',
  marginBottom: '24px',
  textAlign: 'center',
};

const yieldContainerStyle = {
  backgroundColor: '#f0fdf4',
  borderRadius: '12px',
  padding: '24px',
  marginBottom: '24px',
  textAlign: 'center',
};

const yieldLabelStyle = {
  fontSize: '14px',
  color: '#6b7280',
  marginBottom: '8px',
};

const yieldValueStyle = {
  fontSize: '36px',
  fontWeight: '700',
  color: '#16a34a',
};

const yieldUnitStyle = {
  fontSize: '16px',
  color: '#6b7280',
  marginLeft: '8px',
};

export default function ResultDashboard({ result }) {
  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Prediction Results</h2>
      
      <div style={yieldContainerStyle}>
        <div style={yieldLabelStyle}>Yield Prediction</div>
        <span style={yieldValueStyle}>
          {result.yield_prediction.toFixed(2)}
        </span>
        <span style={yieldUnitStyle}>kg/ha</span>
      </div>

      <RiskMeter 
        label="Disease Risk Score" 
        value={result.disease_risk_score} 
      />
      
      <RiskMeter 
        label="Drought Risk Score" 
        value={result.drought_risk_score} 
      />
    </div>
  );
}
