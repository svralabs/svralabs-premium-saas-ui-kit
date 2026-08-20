import { useState, useEffect } from 'react';
import { dashboardData } from '../mocks/dashboardData';
import { ArrowLeft, ArrowRight, Bell, Check, X, Search, Settings, User, Calendar, Heart, Star } from 'lucide-react';

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? <span className="material-symbols-outlined">light_mode</span> : <span className="material-symbols-outlined">dark_mode</span>}
              </button>
              <div className="relative">
                <button
                  onClick={toggleNotifications}
                  className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-10">
                    {dashboardData.notifications.map((notification) => (
                      <div key={notification.id} className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                        <div className="flex items-center">
                          <span className="material-symbols-outlined mr-2">{notification.icon}</span>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.message}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined">account_circle</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">John Doe</span>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => handleTabChange('overview')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'}`}
              >
                Overview
              </button>
              <button
                onClick={() => handleTabChange('analytics')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'analytics' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'}`}
              >
                Analytics
              </button>
              <button
                onClick={() => handleTabChange('reports')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'reports' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'}`}
              >
                Reports
              </button>
            </nav>
          </div>

          <div className="mt-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {dashboardData.summaryCards.map((card) => (
                <div key={card.id} className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                        <span className="material-symbols-outlined text-white">{card.icon}</span>
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{card.title}</dt>
                          <dd className="flex items-baseline">
                            <div className="text-2xl font-semibold text-gray-900 dark:text-white">{card.value}</div>
                            <div className={`ml-2 flex items-baseline text-sm font-semibold ${card.change.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                              {card.change}
                            </div>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 shadow rounded-lg p-5">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white">User Statistics</h2>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-md">Day</button>
                  <button className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-md">Week</button>
                  <button className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-md">Month</button>
                </div>
              </div>
              <div className="h-80">
                {/* Chart placeholder - to be replaced with actual chart component */}
                <div className="h-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-md">
                  <p className="text-gray-500 dark:text-gray-400">Chart will be implemented here</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-5">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-5">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {dashboardData.quickActions.map((action) => (
                  <button
                    key={action.id}
                    className="flex flex-col items-center justify-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <span className="material-symbols-outlined mb-2">{action.icon}</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{action.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white dark:bg-gray-800 shadow rounded-lg p-5">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-5">Recent Activity</h2>
            <div className="flow-root">
              <ul className="-mb-8">
                {dashboardData.recentActivity.map((activity, index) => (
                  <li key={activity.id}>
                    <div className="relative pb-8">
                      {index !== dashboardData.recentActivity.length - 1 && (
                        <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200 dark:bg-gray-700" aria-hidden="true" />
                      )}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className="h-8 w-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 ring-8 ring-white dark:ring-gray-800">
                            <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">{activity.icon}</span>
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {activity.user} <span className="font-medium text-gray-900 dark:text-white">{activity.action}</span>
                            </p>
                          </div>
                          <div className="text-right text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                            <time dateTime={activity.time}>{activity.time}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
