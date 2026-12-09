import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { toast } from 'sonner';
import {
  changeAdminPassword,
  clearAuthError,
  fetchCurrentAdmin,
} from '../../store/slices/authSlice';

export default function AdminSecurityPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { admin, passwordLoading } = useSelector((state) => state.auth);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    dispatch(fetchCurrentAdmin());
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.warning('New password and confirmation do not match.');
      return;
    }

    const action = await dispatch(changeAdminPassword({ currentPassword, newPassword }));
    if (!action.error) {
      toast.success('Password updated. All active sessions revoked; redirecting to login...');
      setTimeout(() => {
        navigate('/admin/login', { replace: true });
      }, 1200);
    } else {
      toast.error(action.payload?.message || 'Failed to update password.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Account &amp; Security</h1>
          <p className="admin-page-subtitle">
            Review your authenticated session profile and rotate your password.
          </p>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 20,
        }}
      >
        <div className="admin-card">
          <h2 style={{ fontSize: 17, color: '#fff', marginBottom: 16 }}>Active Admin Profile</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
            <div>
              <span style={{ color: '#9f9bbc', display: 'block', fontSize: 12 }}>Name</span>
              <strong>{admin?.name}</strong>
            </div>
            <div>
              <span style={{ color: '#9f9bbc', display: 'block', fontSize: 12 }}>Email</span>
              <strong>{admin?.email}</strong>
            </div>
            <div>
              <span style={{ color: '#9f9bbc', display: 'block', fontSize: 12 }}>Role</span>
              <span className="admin-badge admin-badge-muted">{admin?.role}</span>
            </div>
            <div>
              <span style={{ color: '#9f9bbc', display: 'block', fontSize: 12 }}>Status</span>
              <span className="admin-badge admin-badge-success">{admin?.status}</span>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h2 style={{ fontSize: 17, color: '#fff', marginBottom: 16 }}>Change Password</h2>

          <form onSubmit={handleChangePassword}>
            <div className="admin-form-group">
              <label className="admin-label">Current Password *</label>
              <input
                type="password"
                className="admin-input"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">New Password *</label>
              <input
                type="password"
                className="admin-input"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 8 chars, upper, lower, number, symbol"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Confirm New Password *</label>
              <input
                type="password"
                className="admin-input"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={passwordLoading}
              className="admin-btn admin-btn-primary"
            >
              <KeyRound size={15} />
              <span>{passwordLoading ? 'Updating...' : 'Update Password'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
