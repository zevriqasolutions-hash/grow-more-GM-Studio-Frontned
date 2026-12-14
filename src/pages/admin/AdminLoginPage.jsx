import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { toast } from 'sonner';
import {
  clearAuthError,
  initializeAdminSession,
  loginAdmin,
} from '../../store/slices/authSlice';
import '../../styles/admin.css';

export default function AdminLoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, initialized, loading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const redirectTo = location.state?.from || '/admin';

  useEffect(() => {
    if (!initialized && !loading) {
      dispatch(initializeAdminSession());
    }
  }, [dispatch, initialized, loading]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const action = await dispatch(loginAdmin({ email: email.trim(), password }));
    if (action.error) {
      toast.error(action.payload?.message || 'Invalid credentials or sign-in failed.');
    } else {
      toast.success('Signed in successfully.');
    }
  };

  return (
    <div className="admin-login-screen">
      <div className="admin-login-card">
        <div className="admin-brand-mark">Grow More Studio</div>
        <h1 className="admin-login-title">Admin Sign In</h1>
        <p className="admin-login-subtitle">
          Sign in to manage categories, subcategories, portfolio items, and website CMS pages.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label className="admin-label" htmlFor="admin-email">
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'rgba(255,252,201,0.45)',
                }}
              />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                className="admin-input"
                style={{ paddingLeft: 38 }}
                placeholder="superadmin@growmore.local"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="admin-form-group" style={{ marginBottom: 22 }}>
            <label className="admin-label" htmlFor="admin-password">
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'rgba(255,252,201,0.45)',
                }}
              />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                className="admin-input"
                style={{ paddingLeft: 38, paddingRight: 40 }}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'rgba(255,252,201,0.55)',
                  padding: 4,
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="admin-btn admin-btn-primary"
            style={{ width: '100%', padding: '12px 16px' }}
          >
            {loading ? 'Signing in...' : 'Sign In to Admin Portal'}
          </button>
        </form>
      </div>
    </div>
  );
}
