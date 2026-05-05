import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudios } from '../api/api';

function StudiosPage() {
  const [studios, setStudios] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getStudios()
      .then(setStudios)
      .catch(() => setError('Failed to load studios.'));
  }, []);

  return (
    <section>
      <h2>Studios</h2>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {studios.map((studio) => (
          <article className="card" key={studio.id}>
            <h3>{studio.name}</h3>
            <p>{studio.description || 'No description'}</p>
            <button onClick={() => navigate(`/bookings/new?studioId=${studio.id}`)}>Book</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StudiosPage;
