import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Edit2, Plus, Search, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import {
  clearSubcategoriesError,
  createSubcategory,
  deleteSubcategory,
  fetchSubcategories,
  updateSubcategory,
  updateSubcategoryStatus,
} from '../../store/slices/subcategoriesSlice';

const EMPTY_FORM = {
  categoryId: '',
  name: '',
  slug: '',
  description: '',
  sortOrder: 0,
  status: 'active',
};

export default function AdminSubcategoriesPage() {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((state) => state.categories);
  const { items: subcategories, loading, saving, error } = useSelector(
    (state) => state.subcategories
  );
  const { admin } = useSelector((state) => state.auth);

  const canEdit = ['super_admin', 'admin', 'editor'].includes(admin?.role);
  const canDelete = ['super_admin', 'admin'].includes(admin?.role);

  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories({ limit: 100 }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchSubcategories({
        categoryId: categoryFilter || undefined,
        status: statusFilter || undefined,
        search: search || undefined,
      })
    );
  }, [dispatch, categoryFilter, statusFilter, search]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const openCreateModal = () => {
    dispatch(clearSubcategoriesError());
    if (categories.length === 0) {
      toast.warning('No parent categories found to link a subcategory.');
      return;
    }
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      categoryId: categoryFilter || (categories[0]?.id ? String(categories[0].id) : ''),
    });
    setModalOpen(true);
  };

  const openEditModal = (sub) => {
    dispatch(clearSubcategoriesError());
    setEditingId(sub.id);
    setForm({
      categoryId: String(sub.categoryId),
      name: sub.name,
      slug: sub.slug,
      description: sub.description || '',
      sortOrder: sub.sortOrder ?? 0,
      status: sub.status || 'active',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.categoryId) {
      toast.warning('Please select a parent category.');
      return;
    }

    const payload = {
      categoryId: Number(form.categoryId),
      name: form.name.trim(),
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      description: form.description.trim() || null,
      sortOrder: Number(form.sortOrder) || 0,
      status: form.status,
    };

    const action = editingId
      ? await dispatch(updateSubcategory({ id: editingId, updates: payload }))
      : await dispatch(createSubcategory(payload));

    if (!action.error) {
      setModalOpen(false);
      toast.success(
        editingId ? 'Subcategory updated successfully.' : 'Subcategory created successfully.'
      );
      dispatch(
        fetchSubcategories({
          categoryId: categoryFilter || undefined,
          status: statusFilter || undefined,
          search: search || undefined,
        })
      );
    } else {
      toast.error(action.payload?.message || 'Failed to save subcategory.');
    }
  };

  const handleToggleStatus = async (sub) => {
    const nextStatus = sub.status === 'active' ? 'inactive' : 'active';
    const action = await dispatch(updateSubcategoryStatus({ id: sub.id, status: nextStatus }));
    if (!action.error) {
      toast.success(`Subcategory "${sub.name}" marked ${nextStatus}.`);
    } else {
      toast.error(action.payload?.message || 'Failed to update subcategory status.');
    }
  };

  const handleDeleteRequest = (sub) => {
    dispatch(clearSubcategoriesError());
    setDeleteTarget(sub);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const targetName = deleteTarget.name;
    const action = await dispatch(deleteSubcategory(deleteTarget.id));
    if (!action.error) {
      setDeleteTarget(null);
      toast.success(`Subcategory "${targetName}" deleted successfully.`);
    } else {
      toast.error(action.payload?.message || 'Failed to delete subcategory.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Subcategories</h1>
          <p className="admin-page-subtitle">
            Create, edit, activate, and organize subcategories under each parent category.
          </p>
        </div>

        {canEdit && (
          <button
            type="button"
            onClick={openCreateModal}
            className="admin-btn admin-btn-primary"
            disabled={categories.length === 0}
          >
            <Plus size={16} />
            <span>New Subcategory</span>
          </button>
        )}
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 300 }}>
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
              placeholder="Search subcategory..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="admin-select"
            style={{ width: 220 }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            className="admin-select"
            style={{ width: 150 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Name</th>
                <th>Parent Category</th>
                <th>Slug</th>
                <th>Items</th>
                <th>Status</th>
                {(canEdit || canDelete) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={canEdit || canDelete ? 7 : 6} style={{ textAlign: 'center' }}>
                    Loading subcategories...
                  </td>
                </tr>
              ) : subcategories.length === 0 ? (
                <tr>
                  <td
                    colSpan={canEdit || canDelete ? 7 : 6}
                    style={{ textAlign: 'center', color: 'rgba(255,252,201,0.55)' }}
                  >
                    No subcategories found.
                  </td>
                </tr>
              ) : (
                subcategories.map((sub) => (
                  <tr key={sub.id}>
                    <td>{sub.sortOrder}</td>
                    <td>
                      <div style={{ fontWeight: 600, color: '#fff' }}>{sub.name}</div>
                      {sub.description && (
                        <div
                          style={{
                            fontSize: 12,
                            color: 'rgba(255,252,201,0.55)',
                            maxWidth: 260,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {sub.description}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="admin-badge admin-badge-muted">{sub.categoryName}</span>
                    </td>
                    <td>
                      <code>{sub.slug}</code>
                    </td>
                    <td>{sub.itemCount}</td>
                    <td>
                      <span
                        className={`admin-badge ${
                          sub.status === 'active' ? 'admin-badge-success' : 'admin-badge-warning'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    {(canEdit || canDelete) && (
                      <td>
                        <div className="admin-actions-row">
                          {canEdit && (
                            <>
                              <button
                                type="button"
                                onClick={() => openEditModal(sub)}
                                className="admin-btn admin-btn-secondary admin-btn-sm"
                              >
                                <Edit2 size={13} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleStatus(sub)}
                                className="admin-btn admin-btn-secondary admin-btn-sm"
                              >
                                {sub.status === 'active' ? 'Deactivate' : 'Activate'}
                              </button>
                            </>
                          )}
                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => handleDeleteRequest(sub)}
                              className="admin-btn admin-btn-danger admin-btn-sm"
                              aria-label={`Delete ${sub.name}`}
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingId ? 'Edit Subcategory' : 'Create Subcategory'}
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
              <div className="admin-form-grid">
                <div className="admin-form-group full">
                  <label className="admin-label">Parent Category *</label>
                  <select
                    className="admin-select"
                    required
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  >
                    <option value="">Select category...</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Subcategory Name *</label>
                  <input
                    className="admin-input"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Commercials"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Slug (auto-generated if blank)</label>
                  <input
                    className="admin-input"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="commercials"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Sort Order</label>
                  <input
                    type="number"
                    min={0}
                    className="admin-input"
                    value={form.sortOrder}
                    onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Status</label>
                  <select
                    className="admin-select"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="admin-form-group full">
                  <label className="admin-label">Description</label>
                  <textarea
                    className="admin-textarea"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-actions-row" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Subcategory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Subcategory"
        itemName={deleteTarget?.name}
        description="This subcategory will be permanently removed. Any linked content items will remain but will no longer belong to this subcategory."
        confirmLabel="Delete Subcategory"
        loading={saving}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
