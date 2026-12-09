import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      className={`theme-toggle ${isDark ? 'toggle-dark' : 'toggle-light'}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="toggle-thumb">
        {isDark ? (
          <Moon size={13} className="toggle-icon text-indigo-400" />
        ) : (
          <Sun size={13} className="toggle-icon text-amber-500" />
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;
