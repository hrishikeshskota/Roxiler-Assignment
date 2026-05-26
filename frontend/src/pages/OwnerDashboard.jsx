import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import SortableTable from '../components/SortableTable';
import { api } from '../api/client';

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [sort, setSort] = useState({ sortBy: 'name', sortDir: 'ASC' });
  const [error, setError] = useState('');

  useEffect(() => {
    api('/stores/owner/dashboard')
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  const sortedRaters = [...(data?.raters || [])].sort((a, b) => {
    const dir = sort.sortDir === 'ASC' ? 1 : -1;
    const av = a[sort.sortBy] ?? '';
    const bv = b[sort.sortBy] ?? '';
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'rating', label: 'Rating given', sortable: true },
  ];

  return (
    <Layout title="Store owner dashboard">
      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <div className="stats">
            <div className="stat-card">
              <span>Store</span>
              <strong>{data.storeName}</strong>
            </div>
            <div className="stat-card">
              <span>Average rating</span>
              <strong>{data.averageRating}</strong>
            </div>
          </div>

          <h2>Users who rated your store</h2>
          <SortableTable
            columns={columns}
            rows={sortedRaters}
            sort={sort}
            onSort={setSort}
          />
        </>
      )}
    </Layout>
  );
}
