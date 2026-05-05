import { useEffect, useState } from 'react';
import { deleteBooking, getBookings } from '../api/api';
import { useAuth } from '../auth/AuthContext';

function BookingsPage() {
  const { isAdmin } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [dateFilter, setDateFilter] = useState('');
  const [error, setError] = useState('');

  const loadBookings = () => {
    getBookings(dateFilter)
      .then(setBookings)
      .catch(() => setError('Failed to load bookings.'));
  };

  useEffect(() => {
    loadBookings();
  }, [dateFilter]);

  const onDelete = async (id) => {
    try {
      await deleteBooking(id);
      loadBookings();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to delete booking.');
    }
  };

  return (
    <section>
      <h2>{isAdmin ? 'All Bookings' : 'My Bookings'}</h2>
      {error && <p className="error">{error}</p>}

      <label className="filter">
        Filter by date
        <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
      </label>

      <div className="list">
        {bookings.map((booking) => (
          <article className="card" key={booking.id}>
            <h3>{booking.studioName}</h3>
            <p>Date: {booking.bookingDate}</p>
            <p>Slot: {booking.timeSlotLabel}</p>
            <p>Client: {booking.clientName}</p>
            <button className="danger" onClick={() => onDelete(booking.id)}>
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BookingsPage;
