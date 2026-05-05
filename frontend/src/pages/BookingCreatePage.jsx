import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { createBooking, getClients, getOccupiedSlots, getStudios, getTimeSlots } from '../api/api';
import { useAuth } from '../auth/AuthContext';

function BookingCreatePage() {
  const { isAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const initialStudioId = searchParams.get('studioId') || '';

  const [studios, setStudios] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [clients, setClients] = useState([]);
  const [occupiedSlotIds, setOccupiedSlotIds] = useState([]);

  const [studioId, setStudioId] = useState(initialStudioId);
  const [timeSlotId, setTimeSlotId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [clientId, setClientId] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const requests = [getStudios(), getTimeSlots()];
    if (isAdmin) {
      requests.push(getClients());
    }

    Promise.all(requests)
      .then(([studiosData, slotsData, clientsData]) => {
        setStudios(studiosData);
        setTimeSlots(slotsData);
        if (isAdmin) {
          setClients(clientsData || []);
        }
      })
      .catch(() => setError('Failed to load form data.'));
  }, [isAdmin]);

  useEffect(() => {
    const loadOccupiedSlots = async () => {
      if (!bookingDate || !studioId) {
        setOccupiedSlotIds([]);
        return;
      }

      try {
        const occupiedIds = await getOccupiedSlots(Number(studioId), bookingDate);

        setOccupiedSlotIds(occupiedIds);
        if (timeSlotId && occupiedIds.includes(Number(timeSlotId))) {
          setTimeSlotId('');
        }
      } catch {
        setError('Failed to load occupied slots.');
      }
    };

    loadOccupiedSlots();
  }, [bookingDate, studioId]);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    if (!studioId || !timeSlotId || !bookingDate) {
      setError('Please fill all fields.');
      return;
    }

    if (isAdmin && !clientId) {
      setError('Admin must choose client.');
      return;
    }

    if (occupiedSlotIds.includes(Number(timeSlotId))) {
      setError('Selected slot is already occupied. Please choose another slot.');
      return;
    }

    try {
      const payload = {
        studioId: Number(studioId),
        timeSlotId: Number(timeSlotId),
        bookingDate,
      };

      if (isAdmin) {
        payload.clientId = Number(clientId);
      }

      await createBooking(payload);
      setMessage('Booking created successfully.');
    } catch (requestError) {
      const backendMessage = requestError.response?.data?.message;
      setError(backendMessage || 'Booking failed.');
    }
  };

  return (
    <section>
      <h2>Create Booking</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={submit}>
        {isAdmin && (
          <label>
            Client
            <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
              <option value="">Select client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.displayName}
                </option>
              ))}
            </select>
          </label>
        )}

        <label>
          Studio
          <select value={studioId} onChange={(e) => setStudioId(e.target.value)}>
            <option value="">Select studio</option>
            {studios.map((studio) => (
              <option key={studio.id} value={studio.id}>
                {studio.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
        </label>

        <label>
          Time Slot
          <select value={timeSlotId} onChange={(e) => setTimeSlotId(e.target.value)}>
            <option value="">Select slot</option>
            {timeSlots.map((slot) => {
              const occupied = occupiedSlotIds.includes(slot.id);
              return (
                <option key={slot.id} value={slot.id} disabled={occupied}>
                  {slot.startTime} - {slot.endTime}
                  {occupied ? ' (occupied)' : ''}
                </option>
              );
            })}
          </select>
        </label>

        {bookingDate && studioId && occupiedSlotIds.length > 0 && (
          <p className="warning">Some slots are already occupied for selected studio/date.</p>
        )}

        <button type="submit">Create Booking</button>
      </form>
    </section>
  );
}

export default BookingCreatePage;
