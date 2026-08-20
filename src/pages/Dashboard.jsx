import React from 'react';
import MetricCard from '../components/MetricCard';
import ActivityTable from '../components/ActivityTable';

export default function Dashboard() {
  const metrics = [
    { title: 'Total Users', value: '1,234', change: '12%', changeType: 'increase' },
    { title: 'Active Projects', value: '45', change: '5%', changeType: 'increase' },
    { title: 'Pending Tasks', value: '23', change: '3%', changeType: 'decrease' },
    { title: 'Revenue', value: '$12,345', change: '8%', changeType: 'increase' },
  ];

  const quickActions = [
    { icon: 'add', label: 'New Project' },
    { icon: 'upload', label: 'Upload File' },
    { icon: 'person_add', label: 'Add User' },
    { icon: 'settings', label: 'Settings' },
  ];

  return (
    <div className="dashboard">
      <div className="metrics">
        {metrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            changeType={metric.changeType}
          />
        ))}
      </div>
      <div className="content">
        <ActivityTable />
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions">
            {quickActions.map((action, index) => (
              <button key={index} className="action-button">
                <span className="material-symbols-outlined">{action.icon}</span>
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
