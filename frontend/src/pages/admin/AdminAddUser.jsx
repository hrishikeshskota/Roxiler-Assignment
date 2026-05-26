import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { api } from '../../api/client';
import {
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
} from '../../utils/validation';

export default function AdminAddUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'USER',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const checks = [
      validateName(form.name),
      validateEmail(form.email),
      validateAddress(form.address),
      validatePassword(form.password),
    ].filter(Boolean);

    if (checks.length) {
      setError(checks[0]);
      return;
    }

    try {
      await api('/users', { method: 'POST', body: JSON.stringify(form) });
      navigate('/admin/users');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Add user">
      <form className="card narrow" onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}

        <label>
          Name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>

        <label>
          Address
          <textarea
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </label>

        <label>
          Role
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="USER">Normal User</option>
            <option value="ADMIN">System Administrator</option>
            <option value="STORE_OWNER">Store Owner</option>
          </select>
        </label>

        <button type="submit">Save user</button>
      </form>
    </Layout>
  );
}
