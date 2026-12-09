import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { initializeAdminSession } from '../../store/slices/authSlice';

export default function ProtectedAdminRoute({ allowedRoles }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const { isAuthenticated, initialized, loading, admin } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!initialized && !loading) {
      dispatch(initializeAdminSession());
    }
  }, [dispatch, initialized, loading]);

  if (!initialized) {
    return (
      <div className="admin-login-screen">
        <div className="admin-login-card" style={{ textAlign: 'center' }}>
          <div className="admin-brand-mark" style={{ justifyContent: 'center' }}>
            Grow More CMS
          </div>
          <p style={{ color: 'rgba(255,252,201,0.75)', fontSize: 14 }}>
            Verifying admin session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  if (allowedRoles && admin && !allowedRoles.includes(admin.role)) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
