import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function RoleRoute({ roles, children }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/studios" replace />;
  }
  return children;
}

export default RoleRoute;
