import React from 'react';

export default function ActivityTable() {
  const activities = [
    { id: 1, user: 'John Doe', action: 'Created new project', time: '2 hours ago', status: 'success' },
    { id: 2, user: 'Jane Smith', action: 'Updated profile', time: '5 hours ago', status: 'pending' },
    { id: 3, user: 'Robert Johnson', action: 'Deleted file', time: '1 day ago', status: 'failed' },
    { id: 4, user: 'Emily Davis', action: 'Shared document', time: '2 days ago', status: 'success' },
    { id: 5, user: 'Michael Wilson', action: 'Commented on task', time: '3 days ago', status: 'pending' },
  ];

  return (
    <div className="activity-table">
      <div className="table-header">
        <h2>Recent Activity</h2>
        <button className="view-all">View All</button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Action</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id}>
              <td>{activity.user}</td>
              <td>{activity.action}</td>
              <td>{activity.time}</td>
              <td>
                <span className={`status status-${activity.status}`}>
                  <span className="material-symbols-outlined">
                    {activity.status === 'success' ? 'check_circle' : activity.status === 'pending' ? 'pending' : 'cancel'}
                  </span>
                  {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
