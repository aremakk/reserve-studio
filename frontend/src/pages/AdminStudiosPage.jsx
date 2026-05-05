import { useEffect, useState } from 'react';
import { createStudio, deleteStudio, getStudios, updateStudio } from '../api/api';

const EMPTY_FORM = { name: '', description: '' };

function AdminStudiosPage() {
  const [studios, setStudios] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadStudios = async () => {
    try {
      setError('');
      setStudios(await getStudios());
    } catch {
      setError('Failed to load studios.');
    }
  };

  useEffect(() => {
    loadStudios();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError('Studio name is required.');
      return;
    }

    try {
      setError('');
      if (editingId) {
        await updateStudio(editingId, form);
      } else {
        await createStudio(form);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadStudios();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to save studio.');
    }
  };

  const onEdit = (studio) => {
    setEditingId(studio.id);
    setForm({ name: studio.name, description: studio.description || '' });
  };

  const onDelete = async (id) => {
    try {
      setError('');
      await deleteStudio(id);
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      await loadStudios();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to delete studio.');
    }
  };

  return (
    <section>
      <h2>Admin: Studios</h2>
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={onSubmit}>
        <label>
          Studio name
          <input
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Studio C"
          />
        </label>

        <label>
          Description
          <input
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Rehearsal room"
          />
        </label>

        <div className="actions-row">
          <button type="submit">{editingId ? 'Update Studio' : 'Create Studio'}</button>
          {editingId && (
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="list">
        {studios.map((studio) => (
          <article className="card" key={studio.id}>
            <h3>{studio.name}</h3>
            <p>{studio.description || 'No description'}</p>
            <div className="actions-row">
              <button type="button" onClick={() => onEdit(studio)}>
                Edit
              </button>
              <button type="button" className="danger" onClick={() => onDelete(studio.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AdminStudiosPage;
