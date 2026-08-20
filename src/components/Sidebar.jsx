import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const menuItems = [
  { name: 'Dashboard', icon: 'dashboard', path: '/' },
  { name: 'Projects', icon: 'folder', path: '/projects' },
  { name: 'Tasks', icon: 'checklist', path: '/tasks' },
  { name: 'Calendar', icon: 'calendar_month', path: '/calendar' },
  { name: 'Messages', icon: 'mail', path: '/messages' },
  { name: 'Settings', icon: 'settings', path: '/settings' },
];

export default function Sidebar({ isCollapsed }) {
  const [collapsed, setCollapsed] = useState(isCollapsed);

  useEffect(() => {
    setCollapsed(isCollapsed);
  }, [isCollapsed]);

  return (
    <aside className={`bg-surface h-screen transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center">
            <span className="material-symbols-outlined text-2xl">workspace_premium</span>
            <h2 className="text-xl font-bold ml-2">SVRALABS</h2>
          </div>
        )}
      </div>
      <nav className="p-2">
        <ul>
          {menuItems.map((item) => (
            <li key={item.name} className="mb-2">
              <Link
                to={item.path}
                className={`flex items-center p-2 rounded-md hover:bg-primary-light hover:bg-opacity-20 transition-colors ${collapsed ? 'justify-center' : ''}`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {!collapsed && <span className="ml-3">{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
