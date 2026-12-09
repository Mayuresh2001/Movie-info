import { Clapperboard } from 'lucide-react';
import { useNavigate } from 'react-router';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../hooks/useTheme';

export default function Navbar({ theme: propTheme }) {
  const { theme: contextTheme } = useTheme();
  const theme = propTheme || contextTheme;
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  return (
    <div className={`Navbar ${isDark ? 'navbar-dark' : 'navbar-light'}`}>
      <div className="navbar-inner">
        {/* Brand */}
        <div
          className="navbar-brand cursor-pointer"
          onClick={() => navigate('/')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') navigate('/'); }}
        >
          <div className="navbar-logo-icon"><Clapperboard size={24} /></div>
          <div>
            <div className="navbar-title">CineSearch</div>
            <div className="navbar-subtitle">Movies &amp; TV Shows</div>
          </div>
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </div>
  );
}
