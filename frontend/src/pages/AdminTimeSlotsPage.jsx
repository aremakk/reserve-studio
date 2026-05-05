import { useEffect, useState } from 'react';
import { createTimeSlot, deleteTimeSlot, getTimeSlots, updateTimeSlot } from '../api/api';

const EMPTY_FORM = { startTime: '', endTime: '' };

function AdminTimeSlotsPage() {
  const [timeSlots, setTimeSlots] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadTimeSlots = async () => {
    try {
      setError('');
      setTimeSlots(await getTimeSlots());
    } catch {
      setError('Failed to load time slots.');
    }
  };

  useEffect(() => {
    loadTimeSlots();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!form.startTime || !form.endTime) {
      setError('Both start and end time are required.');
      return;
    }

    try {
      setError('');
      if (editingId) {
        await updateTimeSlot(editingId, form);
      } else {
        await createTimeSlot(form);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadTimeSlots();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to save time slot.');
    }
  };

  const onEdit = (slot) => {
    setEditingId(slot.id);
    setForm({ startTime: slot.startTime, endTime: slot.endTime });
  };

  const onDelete = async (id) => {
    try {
      setError('');
      await deleteTimeSlot(id);
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      await loadTimeSlots();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to delete time slot.');
    }
  };

  return (
    <section>
      <h2>Admin: Time Slots</h2>
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={onSubmit}>
        <label>
          Start time
          <input
            type="time"
            value={form.startTime}
            onChange={(e) => setForm((prev) => ({ ...prev, startTime: e.target.value }))}
          />
        </label>

        <label>
          End time
          <input
            type="time"
            value={form.endTime}
            onChange={(e) => setForm((prev) => ({ ...prev, endTime: e.target.value }))}
          />
        </label>

        <div className="actions-row">
          <button type="submit">{editingId ? 'Update Slot' : 'Create Slot'}</button>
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
        {timeSlots.map((slot) => (
          <article className="card" key={slot.id}>
            <h3>
              {slot.startTime} - {slot.endTime}
            </h3>
            <div className="actions-row">
              <button type="button" onClick={() => onEdit(slot)}>
                Edit
              </button>
              <button type="button" className="danger" onClick={() => onDelete(slot.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AdminTimeSlotsPage;
