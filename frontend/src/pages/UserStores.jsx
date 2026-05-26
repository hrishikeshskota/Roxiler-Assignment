import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { api } from '../api/client';

export default function UserStores() {
  const [search, setSearch] = useState({ name: '', address: '' });
  const [stores, setStores] = useState([]);
  const [error, setError] = useState('');
  const [pending, setPending] = useState({});

  const loadStores = () => {
    const params = new URLSearchParams();
    if (search.name) params.set('name', search.name);
    if (search.address) params.set('address', search.address);

    api(`/stores?${params.toString()}`)
      .then((data) => {
        setStores(data);
        const initial = {};
        data.forEach((s) => {
          initial[s.id] = s.myRating ?? 3;
        });
        setPending(initial);
      })
      .catch((e) => setError(e.message));
  };

  useEffect(() => {
    loadStores();
  }, []);

  const submitRating = async (store, isUpdate) => {
    const value = Number(pending[store.id]);
    if (value < 1 || value > 5) {
      setError('Rating must be between 1 and 5');
      return;
    }

    try {
      await api('/ratings', {
        method: isUpdate ? 'PUT' : 'POST',
        body: JSON.stringify({ storeId: store.id, value }),
      });
      setError('');
      loadStores();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <Layout title="Browse stores">
      <div className="filters">
        <input
          placeholder="Search by store name"
          value={search.name}
          onChange={(e) => setSearch({ ...search, name: e.target.value })}
        />
        <input
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
        />
        <button type="button" onClick={loadStores}>
          Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="store-list">
        {stores.map((store) => (
          <div className="store-card" key={store.id}>
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            <p>
              Overall rating: <strong>{store.overallRating}</strong>
            </p>
            <p>
              Your rating:{' '}
              {store.myRating != null ? store.myRating : 'Not rated yet'}
            </p>

            <div className="rating-row">
              <select
                value={pending[store.id] ?? 3}
                onChange={(e) =>
                  setPending({ ...pending, [store.id]: e.target.value })
                }
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>

              {store.myRating == null ? (
                <button
                  type="button"
                  onClick={() => submitRating(store, false)}
                >
                  Submit rating
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => submitRating(store, true)}
                >
                  Update rating
                </button>
              )}
            </div>
          </div>
        ))}

        {stores.length === 0 && <p className="muted">No stores found</p>}
      </div>
    </Layout>
  );
}
