import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Edit2, Plus, Search, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import AdminSaveButton from '../../components/admin/AdminSaveButton';
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal';
import {
  clearAdminsError,
  createAdminUser,
  deleteAdminUser,
  fetchAdminUsers,
  updateAdminUser,
  updateAdminUserStatus,
} from '../../store/slices/adminsSlice';

const EMPTY_FORM = {
  name: '',
  email: '',
  password: '',
  role: 'editor',
  status: 'active',
};

export default function AdminUsersPage() {
  const dispatch = useDispatch();
  const { items: admins, pagination, loading, saving, error } = useSelector((state) => state.admins);
  const { admin: currentAdmin } = useSelector((state) => state.auth);

  const isSuperAdmin = currentAdmin?.role === 'super_admin';

  const [filters, setFilters] = useState({
    search: '',
    role: '',
    status: '',
    page: 1,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(
      fetchAdminUsers({
        page: filters.page,
        limit: 20,
        search: filters.search || undefined,
        role: filters.role || undefined,
        status: filters.status || undefined,
      })
    );
  }, [dispatch, filters]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const openCreateModal = () => {
    dispatch(clearAdminsError());
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (user) => {
    dispatch(clearAdminsError());
    setEditingId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      status: user.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const action = editingId
      ? await dispatch(
          updateAdminUser({
            id: editingId,
            updates: {
              name: form.name.trim(),
              email: form.email.trim(),
              role: form.role,
            },
          })
        )
      : await dispatch(
          createAdminUser({
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            role: form.role,
            status: form.status,
          })
        );

    if (!action.error) {
      setModalOpen(false);
      toast.success(editingId ? 'Admin account updated.' : 'Admin account created.');
      dispatch(fetchAdminUsers({ page: filters.page, limit: 20 }));
    } else {
      toast.error(action.payload?.message || 'Failed to save admin account.');
    }
  };

  const handleStatusChange = async (user, nextStatus) => {
    const action = await dispatch(updateAdminUserStatus({ id: user.id, status: nextStatus }));
    if (!action.error) {
      toast.success(`Updated status for ${user.name} to ${nextStatus}.`);
    } else {
      toast.error(action.payload?.message || 'Failed to update admin status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const targetName = deleteTarget.name;
    const action = await dispatch(deleteAdminUser(deleteTarget.id));
    if (!action.error) {
      setDeleteTarget(null);
      toast.success(`Deleted admin user "${targetName}".`);
    } else {
      toast.error(action.payload?.message || 'Failed to delete admin user.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Admin Users &amp; Roles</h1>
          <p className="admin-page-subtitle">
            Manage administrator accounts, role assignments, and account statuses.
          </p>
        </div>

        <button type="button" onClick={openCreateModal} className="admin-btn admin-btn-primary">
          <Plus size={16} />
          <span>New Admin User</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 320 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'rgba(255,252,201,0.45)',
              }}
            />
            <input
              type="text"
              className="admin-input"
              style={{ paddingLeft: 36 }}
              placeholder="Search name or email..."
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value, page: 1 }))}
            />
          </div>

          <select
            className="admin-select"
            style={{ width: 170 }}
            value={filters.role}
            onChange={(e) => setFilters((f) => ({ ...f, role: e.target.value, page: 1 }))}
          >
            <option value="">All Roles</option>
            <option value="super_admin">Super Admin</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>

          <select
            className="admin-select"
            style={{ width: 160 }}
            value={filters.status}
            onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value, page: 1 }))}
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center' }}>
                    Loading admin users...
                  </td>
                </tr>
              ) : admins.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'rgba(255,252,201,0.55)' }}>
                    No admin users found.
                  </td>
                </tr>
              ) : (
                admins.map((user) => (
                  <tr key={user.id}>
                    <td style={{ fontWeight: 600, color: '#fff' }}>
                      {user.name}{' '}
                      {user.id === currentAdmin?.id && (
                        <span className="admin-badge admin-badge-muted" style={{ marginLeft: 6 }}>
                          You
                        </span>
                      )}
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className="admin-badge admin-badge-muted">
                        {user.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`admin-badge ${
                          user.status === 'active'
                            ? 'admin-badge-success'
                            : user.status === 'suspended'
                              ? 'admin-badge-danger'
                              : 'admin-badge-warning'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                    </td>
                    <td>
                      <div className="admin-actions-row">
                        <button
                          type="button"
                          onClick={() => openEditModal(user)}
                          className="admin-btn admin-btn-secondary admin-btn-sm"
                        >
                          <Edit2 size={13} />
                          <span>Edit</span>
                        </button>
                        {user.id !== currentAdmin?.id && (
                          <select
                            className="admin-select"
                            style={{ width: 120, padding: '5px 8px', fontSize: 12 }}
                            value={user.status}
                            onChange={(e) => handleStatusChange(user, e.target.value)}
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="suspended">Suspended</option>
                          </select>
                        )}
                        {isSuperAdmin && user.id !== currentAdmin?.id && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(user)}
                            className="admin-btn admin-btn-danger admin-btn-sm"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-pagination">
          <span>
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal" style={{ maxWidth: 520 }}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingId ? 'Edit Admin User' : 'Create Admin User'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="admin-btn admin-btn-secondary admin-btn-sm"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-group">
                <label className="admin-label">Full Name *</label>
                <input
                  className="admin-input"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Email Address *</label>
                <input
                  type="email"
                  className="admin-input"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              {!editingId && (
                <div className="admin-form-group">
                  <label className="admin-label">Initial Password *</label>
                  <input
                    type="password"
                    className="admin-input"
                    required
                    minLength={8}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min 8 chars, upper, lower, number, symbol"
                  />
                </div>
              )}

              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label className="admin-label">Role</label>
                  <select
                    className="admin-select"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    {isSuperAdmin && <option value="super_admin">Super Admin</option>}
                    {isSuperAdmin && <option value="admin">Admin</option>}
                    <option value="editor">Editor</option>
                    <option value="viewer">Viewer</option>
                  </select>
                </div>

                {!editingId && (
                  <div className="admin-form-group">
                    <label className="admin-label">Status</label>
                    <select
                      className="admin-select"
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="admin-actions-row" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setModalOpen(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <AdminSaveButton
                  saving={saving}
                  idleLabel={editingId ? 'Save Changes' : 'Create Admin'}
                  savingLabel="Saving..."
                />
              </div>
            </form>
          </div>
        </div>
      )}
      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Admin User"
        itemName={deleteTarget?.name}
        description="This administrator account and its active sessions will be permanently removed."
        confirmLabel="Delete Admin"
        loading={saving}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
