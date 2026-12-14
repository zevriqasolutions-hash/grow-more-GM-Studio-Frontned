import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import AdminSaveButton from './AdminSaveButton';

export default function ConfirmDeleteModal({
  isOpen,
  title = 'Confirm Deletion',
  itemName = '',
  description = 'This action cannot be undone.',
  confirmLabel = 'Delete',
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) {
        onCancel?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loading, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="admin-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div
        className="admin-modal"
        style={{ maxWidth: 460 }}
      >
        <div className="admin-modal-header" style={{ marginBottom: 14 }}>
          <div className="admin-actions-row" style={{ gap: 10 }}>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(208, 70, 77, 0.16)',
                border: '1px solid rgba(208, 70, 77, 0.4)',
                color: '#ff8b91',
              }}
            >
              <AlertTriangle size={17} />
            </span>
            <h2 id="confirm-delete-title" className="admin-modal-title" style={{ margin: 0 }}>
              {title}
            </h2>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="admin-btn admin-btn-secondary admin-btn-sm"
            aria-label="Close modal"
          >
            <X size={15} />
          </button>
        </div>

        <p
          style={{
            fontSize: 14,
            lineHeight: 1.55,
            color: 'rgba(255, 252, 201, 0.86)',
            margin: '0 0 8px',
          }}
        >
          Are you sure you want to delete{' '}
          {itemName ? <strong style={{ color: '#ffffff' }}>&ldquo;{itemName}&rdquo;</strong> : 'this item'}
          ?
        </p>

        <p
          style={{
            fontSize: 13,
            lineHeight: 1.5,
            color: 'rgba(255, 252, 201, 0.6)',
            margin: '0 0 22px',
          }}
        >
          {description}
        </p>

        <div className="admin-actions-row" style={{ justifyContent: 'flex-end' }}>
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="admin-btn admin-btn-secondary"
          >
            Cancel
          </button>
          <AdminSaveButton
            type="button"
            saving={loading}
            onClick={onConfirm}
            idleLabel={confirmLabel}
            savingLabel="Deleting..."
            className="admin-btn admin-btn-danger"
          />
        </div>
      </div>
    </div>
  );
}
