import { useTheme } from '../context/ThemeContext';

export default function Header({ toggleSidebar }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-surface h-16 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-primary-light hover:bg-opacity-20 transition-colors"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="text-xl font-bold ml-4">SVRALABS</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-md hover:bg-primary-light hover:bg-opacity-20 transition-colors"
        >
          <span className="material-symbols-outlined">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>
        <button className="p-2 rounded-md hover:bg-primary-light hover:bg-opacity-20 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="p-2 rounded-md hover:bg-primary-light hover:bg-opacity-20 transition-colors">
          <span className="material-symbols-outlined">account_circle</span>
        </button>
      </div>
    </header>
  );
}
