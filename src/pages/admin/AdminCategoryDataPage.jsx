import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Edit2, Image as ImageIcon, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal';
import { validateImageFile, validateMediaUploadFile } from '../../utils/mediaValidation';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import {
  clearContentItemsError,
  createContentItem,
  deleteContentItem,
  fetchContentItems,
  updateContentItem,
  updateContentItemStatus,
} from '../../store/slices/contentItemsSlice';
import { fetchSubcategories } from '../../store/slices/subcategoriesSlice';

const EMPTY_FORM = {
  categoryId: '',
  subcategoryId: '',
  title: '',
  slug: '',
  subtitle: '',
  description: '',
  client: '',
  director: '',
  mediaType: 'video',
  homeSpan: 'none',
  isFeatured: false,
  status: 'draft',
  sortOrder: 0,
  metadataText: '{}',
  existingVideoUrl: '',
  existingPosterUrl: '',
  existingImageUrl: '',
};

function formatFileSize(bytes) {
  if (!bytes) return '0 B';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export default function AdminCategoryDataPage() {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((state) => state.categories);
  const { items: subcategories } = useSelector((state) => state.subcategories);
  const { items, pagination, loading, saving, error } = useSelector(
    (state) => state.contentItems
  );
  const { admin } = useSelector((state) => state.auth);

  const canEdit = ['super_admin', 'admin', 'editor'].includes(admin?.role);
  const canDelete = ['super_admin', 'admin'].includes(admin?.role);

  const [filters, setFilters] = useState({
    categoryId: '',
    subcategoryId: '',
    status: '',
    mediaType: '',
    isFeatured: '',
    search: '',
    sortBy: 'sort_order',
    sortOrder: 'asc',
    page: 1,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [pendingMediaFile, setPendingMediaFile] = useState(null);
  const [pendingMediaPreview, setPendingMediaPreview] = useState('');
  const [pendingMediaKind, setPendingMediaKind] = useState(null);
  const [pendingThumbnailFile, setPendingThumbnailFile] = useState(null);
  const [pendingThumbnailPreview, setPendingThumbnailPreview] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories({ limit: 100 }));
    dispatch(fetchSubcategories({ limit: 100 }));
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  useEffect(() => {
    dispatch(
      fetchContentItems({
        page: filters.page,
        limit: 15,
        categoryId: filters.categoryId || undefined,
        subcategoryId: filters.subcategoryId || undefined,
        status: filters.status || undefined,
        mediaType: filters.mediaType || undefined,
        isFeatured: filters.isFeatured || undefined,
        search: filters.search || undefined,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      })
    );
  }, [dispatch, filters]);

  // Cleanup object URLs when changed or unmounted
  useEffect(() => {
    return () => {
      if (pendingMediaPreview) URL.revokeObjectURL(pendingMediaPreview);
    };
  }, [pendingMediaPreview]);

  useEffect(() => {
    return () => {
      if (pendingThumbnailPreview) URL.revokeObjectURL(pendingThumbnailPreview);
    };
  }, [pendingThumbnailPreview]);

  const resetPendingFiles = () => {
    if (pendingMediaPreview) URL.revokeObjectURL(pendingMediaPreview);
    if (pendingThumbnailPreview) URL.revokeObjectURL(pendingThumbnailPreview);
    setPendingMediaFile(null);
    setPendingMediaPreview('');
    setPendingMediaKind(null);
    setPendingThumbnailFile(null);
    setPendingThumbnailPreview('');
  };

  const closeModal = () => {
    resetPendingFiles();
    setModalOpen(false);
  };

  const filterSubcategories = useMemo(() => {
    if (!filters.categoryId) return subcategories;
    return subcategories.filter((s) => String(s.categoryId) === String(filters.categoryId));
  }, [subcategories, filters.categoryId]);

  const formSubcategories = useMemo(() => {
    if (!form.categoryId) return [];
    return subcategories.filter((s) => String(s.categoryId) === String(form.categoryId));
  }, [subcategories, form.categoryId]);

  const openCreateModal = () => {
    dispatch(clearContentItemsError());
    resetPendingFiles();
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      categoryId: filters.categoryId || (categories[0]?.id ? String(categories[0].id) : ''),
      subcategoryId: filters.subcategoryId || '',
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    dispatch(clearContentItemsError());
    resetPendingFiles();
    setEditingId(item.id);
    setForm({
      categoryId: String(item.categoryId),
      subcategoryId: item.subcategoryId ? String(item.subcategoryId) : '',
      title: item.title || '',
      slug: item.slug || '',
      subtitle: item.subtitle || '',
      description: item.description || '',
      client: item.client || '',
      director: item.director || '',
      mediaType: item.mediaType || 'video',
      homeSpan: item.homeSpan || 'none',
      isFeatured: Boolean(item.isFeatured),
      status: item.status || 'draft',
      sortOrder: item.sortOrder ?? 0,
      metadataText: JSON.stringify(item.metadata || {}, null, 2),
      existingVideoUrl: item.videoUrl || '',
      existingPosterUrl: item.posterUrl || '',
      existingImageUrl: item.imageUrl || '',
    });
    setModalOpen(true);
  };

  const handleSelectPrimaryMedia = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = validateMediaUploadFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    if (pendingMediaPreview) URL.revokeObjectURL(pendingMediaPreview);
    const objectUrl = URL.createObjectURL(file);

    setPendingMediaFile(file);
    setPendingMediaPreview(objectUrl);
    setPendingMediaKind(validation.kind);
    setForm((prev) => ({
      ...prev,
      mediaType:
        validation.kind === 'video' && prev.mediaType === 'mixed' ? 'mixed' : validation.kind,
    }));
  };

  const handleSelectThumbnail = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    if (pendingThumbnailPreview) URL.revokeObjectURL(pendingThumbnailPreview);
    const objectUrl = URL.createObjectURL(file);

    setPendingThumbnailFile(file);
    setPendingThumbnailPreview(objectUrl);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.categoryId) {
      toast.warning('Please select a category.');
      return;
    }

    let parsedMetadata = {};
    if (form.metadataText.trim()) {
      try {
        parsedMetadata = JSON.parse(form.metadataText);
      } catch {
        toast.warning('Metadata must be valid JSON.');
        return;
      }
    }

    const payload = {
      categoryId: Number(form.categoryId),
      subcategoryId: form.subcategoryId ? Number(form.subcategoryId) : null,
      title: form.title.trim(),
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      subtitle: form.subtitle.trim() || null,
      description: form.description.trim() || null,
      client: form.client.trim() || null,
      director: form.director.trim() || null,
      mediaType: form.mediaType,
      homeSpan: form.homeSpan,
      isFeatured: Boolean(form.isFeatured),
      status: form.status,
      sortOrder: Number(form.sortOrder) || 0,
      metadata: parsedMetadata,
      mediaFile: pendingMediaFile || undefined,
      thumbnailFile: pendingThumbnailFile || undefined,
    };

    const action = editingId
      ? await dispatch(updateContentItem({ id: editingId, updates: payload }))
      : await dispatch(createContentItem(payload));

    if (!action.error) {
      closeModal();
      toast.success(
        editingId
          ? 'Content item and media saved successfully.'
          : 'Content item and media created successfully.'
      );
      dispatch(
        fetchContentItems({
          page: filters.page,
          limit: 15,
          categoryId: filters.categoryId || undefined,
          subcategoryId: filters.subcategoryId || undefined,
        })
      );
    } else {
      toast.error(action.payload?.message || 'Failed to save content item.');
    }
  };

  const handleStatusChange = async (item, status) => {
    const action = await dispatch(updateContentItemStatus({ id: item.id, status }));
    if (!action.error) {
      toast.success(`"${item.title}" status changed to ${status}.`);
    } else {
      toast.error(action.payload?.message || 'Failed to update status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const targetTitle = deleteTarget.title;
    const action = await dispatch(deleteContentItem(deleteTarget.id));
    if (!action.error) {
      setDeleteTarget(null);
      toast.success(`"${targetTitle}" deleted successfully.`);
    } else {
      toast.error(action.payload?.message || 'Failed to delete item.');
    }
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'published') return 'admin-badge-success';
    if (status === 'draft') return 'admin-badge-warning';
    return 'admin-badge-muted';
  };

  const activeThumbnailPreview =
    pendingThumbnailPreview ||
    (pendingMediaKind === 'image' ? pendingMediaPreview : '') ||
    form.existingPosterUrl ||
    form.existingImageUrl;

  const activeVideoPreview =
    pendingMediaKind === 'video' ? pendingMediaPreview : form.existingVideoUrl;

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Category-Based Data Management</h1>
          <p className="admin-page-subtitle">
            Manage films, photography, 3D/AI, social, and VR entries with Cloudinary media &amp; thumbnails.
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
            <span>Add Content Item</span>
          </button>
        )}
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div style={{ position: 'relative', flex: '1 1 210px', maxWidth: 280 }}>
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
              placeholder="Search title, client, director..."
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value, page: 1 }))}
            />
          </div>

          <select
            className="admin-select"
            style={{ width: 200 }}
            value={filters.categoryId}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                categoryId: e.target.value,
                subcategoryId: '',
                page: 1,
              }))
            }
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
            style={{ width: 190 }}
            value={filters.subcategoryId}
            onChange={(e) =>
              setFilters((f) => ({ ...f, subcategoryId: e.target.value, page: 1 }))
            }
          >
            <option value="">All Subcategories</option>
            {filterSubcategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>

          <select
            className="admin-select"
            style={{ width: 140 }}
            value={filters.status}
            onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value, page: 1 }))}
          >
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>

          <select
            className="admin-select"
            style={{ width: 135 }}
            value={filters.mediaType}
            onChange={(e) => setFilters((f) => ({ ...f, mediaType: e.target.value, page: 1 }))}
          >
            <option value="">All Media</option>
            <option value="video">Video</option>
            <option value="image">Image</option>
            <option value="mixed">Mixed</option>
          </select>

          <select
            className="admin-select"
            style={{ width: 140 }}
            value={filters.isFeatured}
            onChange={(e) => setFilters((f) => ({ ...f, isFeatured: e.target.value, page: 1 }))}
          >
            <option value="">All Items</option>
            <option value="true">Featured Only</option>
            <option value="false">Non-Featured</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category / Subcategory</th>
                <th>Client / Director</th>
                <th>Media</th>
                <th>Layout</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center' }}>
                    Loading content items...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'rgba(255,252,201,0.55)' }}>
                    No category items match your filters.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="admin-actions-row" style={{ flexWrap: 'nowrap' }}>
                        {(item.posterUrl || item.imageUrl) && (
                          <img
                            src={item.posterUrl || item.imageUrl}
                            alt={item.title}
                            className="admin-thumb"
                          />
                        )}
                        <div>
                          <div style={{ fontWeight: 600, color: '#fff' }}>{item.title}</div>
                          <div style={{ fontSize: 12, color: 'rgba(255,252,201,0.55)' }}>
                            /{item.slug}
                            {item.isFeatured && (
                              <span style={{ color: '#fff229', marginLeft: 8 }}>★ Featured</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{item.categoryName}</div>
                      <div style={{ fontSize: 12, color: '#9f9bbc' }}>
                        {item.subcategoryName || '—'}
                      </div>
                    </td>
                    <td>
                      <div>{item.client || '—'}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,252,201,0.55)' }}>
                        {item.director || ''}
                      </div>
                    </td>
                    <td>
                      <span className="admin-badge admin-badge-muted">{item.mediaType}</span>
                    </td>
                    <td>{item.homeSpan}</td>
                    <td>
                      <span className={`admin-badge ${getStatusBadgeClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions-row">
                        {canEdit && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              className="admin-btn admin-btn-secondary admin-btn-sm"
                            >
                              <Edit2 size={13} />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(
                                  item,
                                  item.status === 'published' ? 'draft' : 'published'
                                )
                              }
                              className="admin-btn admin-btn-secondary admin-btn-sm"
                            >
                              {item.status === 'published' ? 'Unpublish' : 'Publish'}
                            </button>
                          </>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            className="admin-btn admin-btn-danger admin-btn-sm"
                            aria-label={`Delete ${item.title}`}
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
          <div className="admin-actions-row">
            <button
              type="button"
              disabled={!pagination.hasPrevPage}
              onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}
              className="admin-btn admin-btn-secondary admin-btn-sm"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={!pagination.hasNextPage}
              onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}
              className="admin-btn admin-btn-secondary admin-btn-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal" style={{ maxWidth: 840 }}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingId ? 'Edit Category Content Item' : 'Create Category Content Item'}
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={closeModal}
                className="admin-btn admin-btn-secondary admin-btn-sm"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label className="admin-label">Category *</label>
                  <select
                    className="admin-select"
                    required
                    value={form.categoryId}
                    onChange={(e) =>
                      setForm({ ...form, categoryId: e.target.value, subcategoryId: '' })
                    }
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
                  <label className="admin-label">Subcategory</label>
                  <select
                    className="admin-select"
                    value={form.subcategoryId}
                    onChange={(e) => setForm({ ...form, subcategoryId: e.target.value })}
                  >
                    <option value="">None</option>
                    {formSubcategories.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Title *</label>
                  <input
                    className="admin-input"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Project title"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Slug (auto-generated if blank)</label>
                  <input
                    className="admin-input"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="project-slug"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Client</label>
                  <input
                    className="admin-input"
                    value={form.client}
                    onChange={(e) => setForm({ ...form, client: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Director / Lead</label>
                  <input
                    className="admin-input"
                    value={form.director}
                    onChange={(e) => setForm({ ...form, director: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Media Type</label>
                  <select
                    className="admin-select"
                    value={form.mediaType}
                    onChange={(e) => setForm({ ...form, mediaType: e.target.value })}
                  >
                    <option value="video">Video</option>
                    <option value="image">Image</option>
                    <option value="mixed">Mixed</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Home Grid Span</label>
                  <select
                    className="admin-select"
                    value={form.homeSpan}
                    onChange={(e) => setForm({ ...form, homeSpan: e.target.value })}
                  >
                    <option value="none">None</option>
                    <option value="full">Full Width</option>
                    <option value="half">Half Width</option>
                    <option value="left-9">Left 9 Columns</option>
                    <option value="right-9">Right 9 Columns</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Status</label>
                  <select
                    className="admin-select"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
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

                <div className="admin-form-group full">
                  <label className="admin-label">Subtitle</label>
                  <input
                    className="admin-input"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  />
                </div>

                {/* Cloudinary Media & Thumbnail Selection (uploaded on final submit) */}
                <div
                  className="admin-form-group full"
                  style={{
                    background: 'rgba(255, 252, 201, 0.03)',
                    border: '1px solid rgba(255, 252, 201, 0.12)',
                    borderRadius: 12,
                    padding: 16,
                  }}
                >
                  <div
                    className="admin-actions-row"
                    style={{ justifyContent: 'space-between', marginBottom: 12 }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: 14 }}>
                        Media &amp; Thumbnail Upload (Cloudinary)
                      </div>
                      <div style={{ fontSize: 12, color: 'rgba(255,252,201,0.6)', marginTop: 2 }}>
                        Videos: MP4, WebM, MOV, M4V (max 50 MB) · Images &amp; Thumbnails: JPEG, PNG, WebP, AVIF (max 5 MB). Stored in Cloudinary and database on final submit.
                      </div>
                    </div>

                    <div className="admin-actions-row">
                      <label
                        className="admin-btn admin-btn-primary admin-btn-sm"
                        style={{ cursor: saving ? 'not-allowed' : 'pointer' }}
                      >
                        <Upload size={13} />
                        <span>
                          {pendingMediaFile ? 'Replace Video / Image' : 'Select Video / Image'}
                        </span>
                        <input
                          type="file"
                          hidden
                          disabled={saving}
                          accept="video/mp4,video/webm,video/quicktime,video/x-m4v,image/jpeg,image/png,image/webp,image/avif"
                          onChange={handleSelectPrimaryMedia}
                        />
                      </label>

                      <label
                        className="admin-btn admin-btn-secondary admin-btn-sm"
                        style={{ cursor: saving ? 'not-allowed' : 'pointer' }}
                      >
                        <ImageIcon size={13} />
                        <span>
                          {pendingThumbnailFile ? 'Replace Thumbnail' : 'Select Custom Thumbnail'}
                        </span>
                        <input
                          type="file"
                          hidden
                          disabled={saving}
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          onChange={handleSelectThumbnail}
                        />
                      </label>
                    </div>
                  </div>

                  {(pendingMediaFile || pendingThumbnailFile) && (
                    <div
                      className="admin-actions-row"
                      style={{ marginBottom: 12, gap: 10, fontSize: 12 }}
                    >
                      {pendingMediaFile && (
                        <span className="admin-badge admin-badge-warning">
                          Media: {pendingMediaFile.name} ({formatFileSize(pendingMediaFile.size)})
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => {
                              if (pendingMediaPreview) URL.revokeObjectURL(pendingMediaPreview);
                              setPendingMediaFile(null);
                              setPendingMediaPreview('');
                              setPendingMediaKind(null);
                            }}
                            style={{ marginLeft: 8, color: '#fff', fontWeight: 700 }}
                            aria-label="Remove selected media"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {pendingThumbnailFile && (
                        <span className="admin-badge admin-badge-muted">
                          Thumbnail: {pendingThumbnailFile.name} (
                          {formatFileSize(pendingThumbnailFile.size)})
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => {
                              if (pendingThumbnailPreview) {
                                URL.revokeObjectURL(pendingThumbnailPreview);
                              }
                              setPendingThumbnailFile(null);
                              setPendingThumbnailPreview('');
                            }}
                            style={{ marginLeft: 8, color: '#fff', fontWeight: 700 }}
                            aria-label="Remove selected thumbnail"
                          >
                            ×
                          </button>
                        </span>
                      )}
                    </div>
                  )}

                  {activeThumbnailPreview || activeVideoPreview ? (
                    <div
                      className="admin-actions-row"
                      style={{ gap: 16, alignItems: 'flex-start' }}
                    >
                      {activeThumbnailPreview && (
                        <div>
                          <div style={{ fontSize: 11, color: '#9f9bbc', marginBottom: 4 }}>
                            {pendingThumbnailPreview || pendingMediaKind === 'image'
                              ? 'Selected Thumbnail Preview'
                              : 'Current Thumbnail'}
                          </div>
                          <img
                            src={activeThumbnailPreview}
                            alt="Thumbnail preview"
                            style={{
                              width: 170,
                              height: 98,
                              objectFit: 'cover',
                              borderRadius: 8,
                              border: '1px solid rgba(255,252,201,0.16)',
                            }}
                          />
                        </div>
                      )}
                      {activeVideoPreview && (
                        <div style={{ flex: 1, minWidth: 220 }}>
                          <div style={{ fontSize: 11, color: '#9f9bbc', marginBottom: 4 }}>
                            {pendingMediaKind === 'video'
                              ? 'Selected Video Preview (auto-generates thumbnail on submit if no custom thumbnail is chosen)'
                              : 'Current Video'}
                          </div>
                          <video
                            src={activeVideoPreview}
                            poster={activeThumbnailPreview || undefined}
                            controls
                            style={{
                              width: '100%',
                              maxWidth: 300,
                              maxHeight: 150,
                              borderRadius: 8,
                              border: '1px solid rgba(255,252,201,0.16)',
                              background: '#000',
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      style={{
                        fontSize: 12.5,
                        color: 'rgba(255,252,201,0.5)',
                        padding: '10px 12px',
                        borderRadius: 8,
                        border: '1px dashed rgba(255,252,201,0.16)',
                      }}
                    >
                      No media selected yet. Select a video or image to preview it before submitting.
                    </div>
                  )}
                </div>

                <div className="admin-form-group full">
                  <label className="admin-label">Description</label>
                  <textarea
                    className="admin-textarea"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                <div className="admin-form-group full">
                  <label className="admin-checkbox-row">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    />
                    <span>Featured on Home / Showcase</span>
                  </label>
                </div>

                <div className="admin-form-group full">
                  <label className="admin-label">Category-Specific Metadata (JSON)</label>
                  <textarea
                    className="admin-textarea code"
                    style={{ minHeight: 110 }}
                    value={form.metadataText}
                    onChange={(e) => setForm({ ...form, metadataText: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-actions-row" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
                <button
                  type="button"
                  disabled={saving}
                  onClick={closeModal}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving
                    ? pendingMediaFile || pendingThumbnailFile
                      ? 'Uploading & Saving...'
                      : 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : 'Create Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Content Item"
        itemName={deleteTarget?.title}
        description="This content entry will be permanently deleted from this category."
        confirmLabel="Delete Item"
        loading={saving}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
