import React from 'react';

export default function MetricCard({ title, value, change, changeType }) {
  return (
    <div className="metric-card">
      <div className="metric-value">{value}</div>
      <div className="metric-label">{title}</div>
      <div className={`metric-change ${changeType}`}>
        <span className="material-symbols-outlined">
          {changeType === 'increase' ? 'arrow_upward' : 'arrow_downward'}
        </span>
        {change}
      </div>
    </div>
  );
}
