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

export default function AdminAddStore() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    ownerName: '',
    ownerEmail: '',
    ownerAddress: '',
    ownerPassword: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const checks = [
      validateEmail(form.email),
      validateAddress(form.address),
      !form.name.trim() ? 'Store name is required' : '',
      validateName(form.ownerName),
      validateEmail(form.ownerEmail),
      validateAddress(form.ownerAddress),
      validatePassword(form.ownerPassword),
    ].filter(Boolean);

    if (checks.length) {
      setError(checks[0]);
      return;
    }

    try {
      await api('/stores', { method: 'POST', body: JSON.stringify(form) });
      navigate('/admin/stores');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Add store">
      <form className="card" onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}

        <h3>Store info</h3>
        <label>
          Store name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>
        <label>
          Store email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>
        <label>
          Store address
          <textarea
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
          />
        </label>

        <h3>Store owner account</h3>
        <label>
          Owner name
          <input
            value={form.ownerName}
            onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
            required
          />
        </label>
        <label>
          Owner email
          <input
            type="email"
            value={form.ownerEmail}
            onChange={(e) => setForm({ ...form, ownerEmail: e.target.value })}
            required
          />
        </label>
        <label>
          Owner address
          <textarea
            value={form.ownerAddress}
            onChange={(e) =>
              setForm({ ...form, ownerAddress: e.target.value })
            }
            required
          />
        </label>
        <label>
          Owner password
          <input
            type="password"
            value={form.ownerPassword}
            onChange={(e) =>
              setForm({ ...form, ownerPassword: e.target.value })
            }
            required
          />
        </label>

        <button type="submit">Save store</button>
      </form>
    </Layout>
  );
}
