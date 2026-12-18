import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ admin }) {
  const { user } = useAuth();
  const allowed = admin ? user?.role === 'admin' : user;
  return allowed ? <Outlet /> : <Navigate to="/login" replace />;
}
