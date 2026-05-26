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
  if (filters.role) params.set('role', filters.role);
  if (sort.sortBy) params.set('sortBy', sort.sortBy);
  if (sort.sortDir) params.set('sortDir', sort.sortDir);
  return params.toString();
}

export default function AdminUsers({ mode }) {
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    address: '',
    role: '',
  });
  const [sort, setSort] = useState({ sortBy: 'name', sortDir: 'ASC' });
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  const path =
    mode === 'admins'
      ? '/users/admins'
      : mode === 'normal'
        ? '/users/normal'
        : '/users';

  const title =
    mode === 'admins'
      ? 'Admin users'
      : mode === 'normal'
        ? 'Normal users'
        : 'All users';

  useEffect(() => {
    const q = buildQuery(filters, sort);
    api(`${path}?${q}`)
      .then(setRows)
      .catch((e) => setError(e.message));
  }, [path, filters, sort]);

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'role', label: 'Role', sortable: true },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <Link to={`/admin/users/${row.id}`}>View</Link>
      ),
    },
  ];

  return (
    <Layout title={title}>
      <div className="actions-row">
        <Link className="btn" to="/admin/users/new">
          Add user
        </Link>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        showRole={mode === 'all'}
      />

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
