import React from 'react';

function getInsights(diseaseRisk, droughtRisk) {
  const insights = [];

  if (droughtRisk > 70) {
    insights.push({
      type: 'critical',
      icon: '🔴',
      text: 'High drought risk. Immediate irrigation recommended.',
    });
  }

  if (diseaseRisk > 70) {
    insights.push({
      type: 'critical',
      icon: '🔴',
      text: 'High disease probability. Monitor crop for fungal infection.',
    });
  }

  if (insights.length === 0) {
    insights.push({
      type: 'stable',
      icon: '🟢',
      text: 'Conditions are stable. Maintain current management practices.',
    });
  }

  return insights;
}

const containerStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
};

const titleStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: '#1f2937',
  marginBottom: '16px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const insightItemStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  padding: '12px',
  borderRadius: '8px',
  marginBottom: '8px',
};

const criticalBgStyle = {
  ...insightItemStyle,
  backgroundColor: '#fef2f2',
  border: '1px solid #fecaca',
};

const stableBgStyle = {
  ...insightItemStyle,
  backgroundColor: '#f0fdf4',
  border: '1px solid #bbf7d0',
};

const insightTextStyle = {
  fontSize: '14px',
  color: '#374151',
  lineHeight: '1.5',
};

const iconStyle = {
  fontSize: '16px',
  flexShrink: 0,
  marginTop: '2px',
};

export default function AdvisoryInsights({ diseaseRisk, droughtRisk }) {
  const insights = getInsights(diseaseRisk, droughtRisk);

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>
        <span>📋</span>
        Advisory Insights
      </h3>
      {insights.map((insight, index) => (
        <div
          key={index}
          style={insight.type === 'critical' ? criticalBgStyle : stableBgStyle}
        >
          <span style={iconStyle}>{insight.icon}</span>
          <span style={insightTextStyle}>{insight.text}</span>
        </div>
      ))}
    </div>
  );
}
