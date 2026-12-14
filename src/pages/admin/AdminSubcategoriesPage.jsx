import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Ban, CheckCircle2, Edit2, Plus, Search, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import AdminSaveButton from '../../components/admin/AdminSaveButton';
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal';
import {
  finalizeSlug,
  moderateSlugInput,
  validateSlug,
} from '../../utils/slugValidation';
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
  const [slugError, setSlugError] = useState('');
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
    setSlugError('');
    setForm({
      ...EMPTY_FORM,
      categoryId: categoryFilter || (categories[0]?.id ? String(categories[0].id) : ''),
    });
    setModalOpen(true);
  };

  const openEditModal = (sub) => {
    dispatch(clearSubcategoriesError());
    setEditingId(sub.id);
    setSlugError('');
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

  const handleSlugChange = (e) => {
    const moderated = moderateSlugInput(e.target.value);
    setForm((prev) => ({ ...prev, slug: moderated }));
    if (slugError) {
      const check = validateSlug(moderated, { required: Boolean(editingId), maxLength: 140 });
      setSlugError(check.valid ? '' : check.error);
    }
  };

  const handleSlugBlur = () => {
    const finalized = finalizeSlug(form.slug);
    setForm((prev) => ({ ...prev, slug: finalized }));
    const check = validateSlug(finalized, { required: Boolean(editingId), maxLength: 140 });
    setSlugError(check.valid ? '' : check.error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.categoryId) {
      toast.warning('Please select a parent category.');
      return;
    }

    const slugCheck = validateSlug(form.slug, {
      required: Boolean(editingId),
      maxLength: 140,
    });
    if (!slugCheck.valid) {
      setSlugError(slugCheck.error);
      toast.warning(slugCheck.error);
      return;
    }
    setSlugError('');

    const payload = {
      categoryId: Number(form.categoryId),
      name: form.name.trim(),
      ...(slugCheck.value ? { slug: slugCheck.value } : {}),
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
                <th>Display Count</th>
                <th>Status</th>
                {(canEdit || canDelete) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={canEdit || canDelete ? 6 : 5} style={{ textAlign: 'center' }}>
                    Loading subcategories...
                  </td>
                </tr>
              ) : subcategories.length === 0 ? (
                <tr>
                  <td
                    colSpan={canEdit || canDelete ? 6 : 5}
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
                    <td>{sub.itemCount ?? 0}</td>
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
                                className="admin-btn admin-btn-secondary admin-btn-icon admin-tooltip"
                                data-tooltip="Edit subcategory"
                                aria-label={`Edit ${sub.name}`}
                              >
                                <Edit2 size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleStatus(sub)}
                                className={`admin-btn admin-btn-icon admin-tooltip ${
                                  sub.status === 'active'
                                    ? 'admin-btn-warning-subtle'
                                    : 'admin-btn-success-subtle'
                                }`}
                                data-tooltip={
                                  sub.status === 'active'
                                    ? 'Deactivate subcategory'
                                    : 'Activate subcategory'
                                }
                                aria-label={
                                  sub.status === 'active'
                                    ? `Deactivate ${sub.name}`
                                    : `Activate ${sub.name}`
                                }
                              >
                                {sub.status === 'active' ? (
                                  <Ban size={14} />
                                ) : (
                                  <CheckCircle2 size={14} />
                                )}
                              </button>
                            </>
                          )}
                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => handleDeleteRequest(sub)}
                              className="admin-btn admin-btn-danger admin-btn-icon admin-tooltip"
                              data-tooltip="Delete subcategory"
                              aria-label={`Delete ${sub.name}`}
                            >
                              <Trash2 size={14} />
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
                  <label className="admin-label">
                    {editingId ? 'Slug *' : 'Slug (auto-generated if blank)'}
                  </label>
                  <input
                    className="admin-input"
                    required={Boolean(editingId)}
                    value={form.slug}
                    onChange={handleSlugChange}
                    onBlur={handleSlugBlur}
                    placeholder="films-video-production"
                    style={slugError ? { borderColor: '#ff8b91' } : undefined}
                  />
                  {slugError ? (
                    <span style={{ fontSize: 12, color: '#ff8b91' }}>{slugError}</span>
                  ) : (
                    <span style={{ fontSize: 11.5, color: 'rgba(255,252,201,0.52)' }}>
                      Lowercase letters, numbers, and hyphens only.
                    </span>
                  )}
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
                  disabled={saving}
                  onClick={() => setModalOpen(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <AdminSaveButton
                  saving={saving}
                  idleLabel={editingId ? 'Save Changes' : 'Create Subcategory'}
                  savingLabel="Saving..."
                />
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
