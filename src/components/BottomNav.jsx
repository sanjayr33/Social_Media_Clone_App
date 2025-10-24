
import { NavLink } from 'react-router-dom';
import { FiHome, FiSearch, FiPlusSquare, FiHeart, FiUser } from 'react-icons/fi';
import { useStore } from '../state/store.js';

export default function BottomNav() {
  const { currentUser } = useStore();
  return (
    <nav className="bottomnav glass-nav" role="navigation" aria-label="Bottom navigation">
      <NavLink
        to="/"
        className={({ isActive }) => `nav-icon${isActive ? ' active' : ''}`}
        aria-label="Home"
        title="Home"
      >
        <FiHome size={28} />
      </NavLink>
      <NavLink
        to="/search"
        className={({ isActive }) => `nav-icon${isActive ? ' active' : ''}`}
        aria-label="Search"
        title="Search"
      >
        <FiSearch size={28} />
      </NavLink>
      <NavLink
        to={currentUser ? '/create' : '/login'}
        className={({ isActive }) => `nav-icon${isActive ? ' active' : ''}`}
        aria-label={currentUser ? 'Create' : 'Sign in to create'}
        title={currentUser ? 'Create' : 'Sign in to create'}
      >
        <FiPlusSquare size={28} />
      </NavLink>
      <NavLink
        to="/notifications"
        className={({ isActive }) => `nav-icon${isActive ? ' active' : ''}`}
        aria-label="Notifications"
        title="Notifications"
      >
        <FiHeart size={28} />
      </NavLink>
      <NavLink
        to={currentUser ? `/u/${currentUser.username}` : '/login'}
        className={({ isActive }) => `nav-icon avatar-btn${isActive ? ' active' : ''}`}
        aria-label={currentUser ? 'Profile' : 'Sign in to view profile'}
        title={currentUser ? 'Profile' : 'Sign in to view profile'}
      >
        <FiUser size={28} />
      </NavLink>
    </nav>
  );
}
