import { NavLink } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function Navigation() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="brand-block">
        <p className="brand-title">SONIC STUDIO RESERVE</p>
        <p className="brand-subtitle">Where every session finds its rhythm</p>
      </div>

      <nav className="nav-links">
        <NavLink to="/studios" end>
          Studios
        </NavLink>
        <NavLink to="/bookings/new" end>
          Create Booking
        </NavLink>
        <NavLink to="/bookings" end>
          Bookings
        </NavLink>
        {isAdmin && <NavLink to="/admin/studios">Admin Studios</NavLink>}
        {isAdmin && <NavLink to="/admin/timeslots">Admin Slots</NavLink>}
      </nav>

      <div className="profile-block">
        <span className="role-chip">{user.role}</span>
        <span className="muted">{user.name}</span>
        <button className="secondary" type="button" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navigation;
