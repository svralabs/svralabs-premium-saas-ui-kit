import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Search, Bell, User, Calendar, Settings, Heart, Star } from 'lucide-react';

const mockStats = [
  { id: 1, title: 'Total Users', value: '1,234', change: '+12%', icon: 'group' },
  { id: 2, title: 'Revenue', value: '$12,345', change: '+8%', icon: 'attach_money' },
  { id: 3, title: 'Active Projects', value: '42', change: '+5%', icon: 'folder' },
  { id: 4, title: 'Support Tickets', value: '12', change: '-3%', icon: 'help' },
];

const mockActivity = [
  { id: 1, user: 'John Doe', action: 'created a new project', time: '2 hours ago', icon: 'add' },
  { id: 2, user: 'Jane Smith', action: 'completed a task', time: '5 hours ago', icon: 'check' },
  { id: 3, user: 'Bob Johnson', action: 'commented on a post', time: '1 day ago', icon: 'comment' },
  { id: 4, user: 'Alice Brown', action: 'updated her profile', time: '2 days ago', icon: 'edit' },
  { id: 5, user: 'Charlie Wilson', action: 'liked a post', time: '3 days ago', icon: 'thumb_up' },
];

const mockActions = [
  { id: 1, title: 'Create Project', icon: 'add' },
  { id: 2, title: 'Add User', icon: 'person_add' },
  { id: 3, title: 'Generate Report', icon: 'description' },
  { id: 4, title: 'Settings', icon: 'settings' },
];

export default function Dashboard() {
  const [stats, setStats] = useState([]);
  const [activity, setActivity] = useState([]);
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats(mockStats);
      setActivity(mockActivity);
      setActions(mockActions);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full bg-white shadow-sm">
              <Search className="h-5 w-5 text-gray-500" />
            </button>
            <button className="p-2 rounded-full bg-white shadow-sm">
              <Bell className="h-5 w-5 text-gray-500" />
            </button>
            <button className="p-2 rounded-full bg-white shadow-sm">
              <User className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? (
            <>
              <div className="bg-white rounded-lg shadow p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="bg-white rounded-lg shadow p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="bg-white rounded-lg shadow p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="bg-white rounded-lg shadow p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            </>
          ) : (
            stats.map(stat => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: stat.id * 0.1 }}
                className="bg-white rounded-lg shadow p-6"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium text-gray-500">{stat.title}</span>
                  <span className={`material-symbols-outlined text-${stat.change.startsWith('+') ? 'green' : 'red'}-500`}>
                    {stat.change.startsWith('+') ? 'trending_up' : 'trending_down'}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.change}
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            </div>
            <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
              {loading ? (
                <>
                  <div className="p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </>
              ) : (
                activity.map(item => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: item.id * 0.1 }}
                    className="p-6 hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <span className="material-symbols-outlined text-blue-500">{item.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.user} {item.action}
                        </p>
                        <p className="text-sm text-gray-500">{item.time}</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              {loading ? (
                <>
                  <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center animate-pulse">
                    <div className="h-8 w-8 bg-gray-200 rounded-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center animate-pulse">
                    <div className="h-8 w-8 bg-gray-200 rounded-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center animate-pulse">
                    <div className="h-8 w-8 bg-gray-200 rounded-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center animate-pulse">
                    <div className="h-8 w-8 bg-gray-200 rounded-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </>
              ) : (
                actions.map(action => (
                  <motion.button
                    key={action.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <span className="material-symbols-outlined text-blue-500 mb-2">{action.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{action.title}</span>
                  </motion.button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
