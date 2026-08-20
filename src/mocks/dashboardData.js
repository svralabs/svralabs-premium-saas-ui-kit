export const dashboardData = {
  stats: {
    revenue: 12000,
    users: 1500,
    projects: 45,
    tasks: 230,
  },
  recentActivity: [
    { id: 1, user: 'John Doe', action: 'created', target: 'Project X', time: '2 hours ago' },
    { id: 2, user: 'Jane Smith', action: 'completed', target: 'Task Y', time: '5 hours ago' },
    { id: 3, user: 'Bob Johnson', action: 'commented on', target: 'Issue Z', time: '1 day ago' },
  ],
  upcomingTasks: [
    { id: 1, title: 'Review design mockups', dueDate: 'Tomorrow', priority: 'High' },
    { id: 2, title: 'Client meeting', dueDate: 'Friday', priority: 'Medium' },
    { id: 3, title: 'Update documentation', dueDate: 'Next week', priority: 'Low' },
  ],
};
