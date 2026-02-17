import React from 'react';
import YieldCard from './YieldCard.jsx';
import CircularGauge from './CircularGauge.jsx';
import AdvisoryInsights from './AdvisoryInsights.jsx';

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};

const titleStyle = {
  fontSize: '20px',
  fontWeight: '700',
  color: '#1f2937',
  marginBottom: '8px',
};

const subtitleStyle = {
  fontSize: '14px',
  color: '#6b7280',
};

const riskContainerStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
};

const riskTitleStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: '#1f2937',
  marginBottom: '16px',
  textAlign: 'center',
};

const gaugesContainerStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  flexWrap: 'wrap',
  gap: '16px',
};

export default function AnalyticsDashboard({ result }) {
  return (
    <div style={containerStyle}>
      <div>
        <h2 style={titleStyle}>Analytics Dashboard</h2>
        <p style={subtitleStyle}>Real-time crop prediction results</p>
      </div>

      <YieldCard value={result.yield_prediction} />

      <div style={riskContainerStyle}>
        <h3 style={riskTitleStyle}>Risk Assessment</h3>
        <div style={gaugesContainerStyle}>
          <CircularGauge
            value={result.disease_risk_score}
            label="Disease Risk"
          />
          <CircularGauge
            value={result.drought_risk_score}
            label="Drought Risk"
          />
        </div>
      </div>

      <AdvisoryInsights
        diseaseRisk={result.disease_risk_score}
        droughtRisk={result.drought_risk_score}
      />
    </div>
  );
}
