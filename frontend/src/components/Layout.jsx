import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children, title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>{title}</h1>
          <p className="muted">
            Signed in as {user?.name} ({user?.role})
          </p>
        </div>
        <nav className="nav">
          {user?.role === 'ADMIN' && (
            <>
              <Link to="/admin">Dashboard</Link>
              <Link to="/admin/users">Users</Link>
              <Link to="/admin/stores">Stores</Link>
            </>
          )}
          {user?.role === 'USER' && <Link to="/stores">Stores</Link>}
          {user?.role === 'STORE_OWNER' && (
            <Link to="/owner">My Store</Link>
          )}
          <Link to="/password">Password</Link>
          <button type="button" className="link-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
