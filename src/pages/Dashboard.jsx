import SummaryCard from '../components/SummaryCard';
import ActivityFeed from '../components/ActivityFeed';

export default function Dashboard() {
  const summaryData = [
    { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', changeType: 'positive' },
    { title: 'New Users', value: '152', change: '+15.8%', changeType: 'positive' },
    { title: 'Active Projects', value: '24', change: '-3.7%', changeType: 'negative' },
    { title: 'Support Tickets', value: '42', change: '+8.3%', changeType: 'positive' },
  ];

  const activityData = [
    { id: 1, user: 'Alex Johnson', action: 'created', target: 'New Project', time: '2 hours ago' },
    { id: 2, user: 'Sarah Williams', action: 'completed', target: 'Task #42', time: '5 hours ago' },
    { id: 3, user: 'Michael Brown', action: 'commented on', target: 'Design Review', time: '1 day ago' },
    { id: 4, user: 'Emily Davis', action: 'uploaded', target: 'Project Files', time: '2 days ago' },
    { id: 5, user: 'David Wilson', action: 'assigned', target: 'New Task', time: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {summaryData.map((card, index) => (
            <SummaryCard
              key={index}
              title={card.title}
              value={card.value}
              change={card.change}
              changeType={card.changeType}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Performance Overview</h2>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-gray-400 text-4xl">bar_chart</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined mr-2">add</span>
                  New Project
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined mr-2">task</span>
                  Create Task
                </button>
                <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined mr-2">upload</span>
                  Upload Files
                </button>
                <button className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined mr-2">support_agent</span>
                  Support Request
                </button>
              </div>
            </div>
          </div>

          <div>
            <ActivityFeed activities={activityData} />
          </div>
        </div>
      </div>
    </div>
  );
}
