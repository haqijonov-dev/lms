import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';

interface Props {
  children: React.ReactNode;
  allow?: Role[];
}

export function ProtectedRoute({ children, allow }: Props) {
  const { isAuthed, role } = useAuth();
  const location = useLocation();

  if (!isAuthed) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (allow && !allow.includes(role)) {
    // авторизован, но нет доступа — отправим на «свою» главную
    if (role === 'employee') return <Navigate to="/employee/my-courses" replace />;
    if (role === 'manager') return <Navigate to="/manager/dashboard" replace />;
    return <Navigate to="/admin/import" replace />;
  }
  return <>{children}</>;
}
