import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import { api } from '../../api/client';

export default function AdminUserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/users/${id}`)
      .then(setUser)
      .catch((e) => setError(e.message));
  }, [id]);

  return (
    <Layout title="User details">
      <p>
        <Link to="/admin/users">← Back to users</Link>
      </p>

      {error && <p className="error">{error}</p>}

      {user && (
        <div className="card narrow">
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Address:</strong> {user.address}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
          {user.role === 'STORE_OWNER' && (
            <p>
              <strong>Store rating:</strong>{' '}
              {user.rating ?? 'No ratings yet'}
            </p>
          )}
        </div>
      )}
    </Layout>
  );
}
