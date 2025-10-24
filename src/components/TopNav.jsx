import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiHeart, FiSearch, FiMessageCircle, FiPlusSquare, FiSun, FiMoon } from 'react-icons/fi';
import { useStore } from '../state/store.js';

export default function TopNav() {
  const navigate = useNavigate();
  const { currentUser, theme, toggleTheme } = useStore();

  return (
    <header className="topnav">
      <div className="logo">
        <span className="logo-text">Instagram</span>
      </div>

      <input placeholder="Search" onFocus={() => navigate('/search')} />

      {/* Right corner: replace full nav with a single message logo */}
      <div className="topnav-right">
        <span className="message-logo" title="Messages">
          <FiMessageCircle size={28} />
        </span>
      </div>
    </header>
  );
}
