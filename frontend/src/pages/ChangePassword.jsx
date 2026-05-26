import { useState } from 'react';
import Layout from '../components/Layout';
import { api } from '../api/client';
import { validatePassword } from '../utils/validation';

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');

    const pwdErr = validatePassword(form.newPassword);
    if (pwdErr) {
      setError(pwdErr);
      return;
    }

    try {
      await api('/auth/password', {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      setMsg('Password updated successfully');
      setForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Change password">
      <form className="card narrow" onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}
        {msg && <p className="success">{msg}</p>}

        <label>
          Current password
          <input
            type="password"
            value={form.currentPassword}
            onChange={(e) =>
              setForm({ ...form, currentPassword: e.target.value })
            }
            required
          />
        </label>

        <label>
          New password
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            required
          />
        </label>

        <button type="submit">Update password</button>
      </form>
    </Layout>
  );
}
