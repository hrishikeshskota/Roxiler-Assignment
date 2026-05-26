import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import { api } from '../../api/client';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/dashboard/stats')
      .then(setStats)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <Layout title="Admin dashboard">
      {error && <p className="error">{error}</p>}

      {stats && (
        <div className="stats">
          <div className="stat-card">
            <span>Total users</span>
            <strong>{stats.totalUsers}</strong>
          </div>
          <div className="stat-card">
            <span>Total stores</span>
            <strong>{stats.totalStores}</strong>
          </div>
          <div className="stat-card">
            <span>Total ratings</span>
            <strong>{stats.totalRatings}</strong>
          </div>
        </div>
      )}

      <div className="actions-row">
        <Link className="btn" to="/admin/users/new">
          Add user
        </Link>
        <Link className="btn" to="/admin/stores/new">
          Add store
        </Link>
      </div>
    </Layout>
  );
}
