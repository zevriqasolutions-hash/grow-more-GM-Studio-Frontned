import { useSelector } from 'react-redux';
import { Loader2 } from 'lucide-react';

/**
 * Submit/action button that transforms into an inline progress button while saving,
 * displaying the uploading/saving label, live upload percentage (when uploading media),
 * and an animated progress bar integrated directly inside the button.
 */
export default function AdminSaveButton({
  saving = false,
  disabled = false,
  hasMedia = false,
  idleLabel = 'Save',
  savingLabel = 'Saving...',
  uploadLabel = 'Uploading...',
  processingLabel = 'Processing & Saving...',
  icon = null,
  className = 'admin-btn admin-btn-primary',
  type = 'submit',
  onClick,
  style,
}) {
  const saveProgress = useSelector((state) => state.saveProgress);

  if (!saving) {
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={className}
        style={style}
      >
        {icon}
        <span>{idleLabel}</span>
      </button>
    );
  }

  const isMediaActive = Boolean(
    hasMedia || (saveProgress.active && saveProgress.hasMedia)
  );
  const percent =
    isMediaActive && typeof saveProgress.percent === 'number'
      ? Math.max(0, Math.min(100, saveProgress.percent))
      : null;

  const activeText = isMediaActive
    ? percent !== null && percent >= 95
      ? processingLabel
      : percent !== null && percent >= 90
        ? 'Compressing...'
        : uploadLabel
    : savingLabel;

  const isIndeterminate = percent === null || percent >= 100;

  return (
    <button
      type={type}
      disabled
      onClick={onClick}
      className={`${className} admin-btn-progress`}
      style={style}
      aria-busy="true"
    >
      <span
        className={`admin-btn-progress-fill ${isIndeterminate ? 'is-indeterminate' : ''}`}
        style={!isIndeterminate ? { width: `${percent}%` } : undefined}
        aria-hidden="true"
      />
      <span
        className={`admin-btn-progress-bar ${isIndeterminate ? 'is-indeterminate' : ''}`}
        style={!isIndeterminate ? { width: `${percent}%` } : undefined}
        aria-hidden="true"
      />
      <span className="admin-btn-progress-content">
        <Loader2 size={14} className="admin-spin" />
        <span>{activeText}</span>
        {percent !== null && (
          <span className="admin-btn-progress-pct">{percent}%</span>
        )}
      </span>
    </button>
  );
}
