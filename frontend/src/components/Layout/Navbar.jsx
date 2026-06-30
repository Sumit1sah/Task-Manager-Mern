import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';
import { CheckSquare, LogOut, LayoutDashboard, ListTodo } from 'lucide-react';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="navbar-brand">
          <div className="navbar-logo">
            <CheckSquare size={20} color="white" />
          </div>
          <span className="navbar-brand-name">TaskFlow</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Link to="/dashboard">
            <button className="btn btn-ghost" style={{ gap: '6px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              <LayoutDashboard size={16} />
              <span style={{ display: 'none', fontSize: '0.875rem' }}>Dashboard</span>
            </button>
          </Link>
          <Link to="/tasks">
            <button className="btn btn-ghost" style={{ gap: '6px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              <ListTodo size={16} />
              <span style={{ display: 'none', fontSize: '0.875rem' }}>Tasks</span>
            </button>
          </Link>
        </div>

        <div className="navbar-actions">
          {user && (
            <div className="navbar-user">
              <div className="navbar-avatar">{getInitials(user.name)}</div>
              <span className="navbar-username">{user.name}</span>
            </div>
          )}
          <button
            className="btn btn-ghost"
            onClick={handleLogout}
            title="Logout"
            style={{ color: 'var(--text-muted)' }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
