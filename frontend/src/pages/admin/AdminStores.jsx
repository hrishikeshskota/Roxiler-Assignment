import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import FilterBar from '../../components/FilterBar';
import SortableTable from '../../components/SortableTable';
import { api } from '../../api/client';

function buildQuery(filters, sort) {
  const params = new URLSearchParams();
  if (filters.name) params.set('name', filters.name);
  if (filters.email) params.set('email', filters.email);
  if (filters.address) params.set('address', filters.address);
  if (sort.sortBy) params.set('sortBy', sort.sortBy);
  if (sort.sortDir) params.set('sortDir', sort.sortDir);
  return params.toString();
}

export default function AdminStores() {
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sort, setSort] = useState({ sortBy: 'name', sortDir: 'ASC' });
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const q = buildQuery(filters, sort);
    api(`/stores/admin?${q}`)
      .then(setRows)
      .catch((e) => setError(e.message));
  }, [filters, sort]);

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'rating', label: 'Rating', sortable: false },
  ];

  return (
    <Layout title="Stores">
      <div className="actions-row">
        <Link className="btn" to="/admin/stores/new">
          Add store
        </Link>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      {error && <p className="error">{error}</p>}

      <SortableTable
        columns={columns}
        rows={rows}
        sort={sort}
        onSort={setSort}
      />
    </Layout>
  );
}
