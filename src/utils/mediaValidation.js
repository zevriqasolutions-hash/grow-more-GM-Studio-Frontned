export const MAX_VIDEO_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/x-m4v',
]);

const ALLOWED_VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'mov', 'm4v']);

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

const ALLOWED_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif']);

function getExtension(filename = '') {
  const parts = String(filename).toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

/**
 * Validates an image upload (max 5 MB, JPEG/PNG/WebP/AVIF).
 * @param {File} file
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'Please select an image file.' };
  }

  const ext = getExtension(file.name);
  if (!ALLOWED_IMAGE_MIMES.has(file.type) || (ext && !ALLOWED_IMAGE_EXTENSIONS.has(ext))) {
    return {
      valid: false,
      error: 'Unsupported image type. Allowed formats: JPEG, PNG, WebP, AVIF.',
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'Image file size must not exceed 5 MB.',
    };
  }

  return { valid: true, kind: 'image', error: null };
}

/**
 * Validates a video upload (max 50 MB, MP4/WebM/MOV/M4V).
 * @param {File} file
 */
export function validateVideoFile(file) {
  if (!file) {
    return { valid: false, error: 'Please select a video file.' };
  }

  const ext = getExtension(file.name);
  if (!ALLOWED_VIDEO_MIMES.has(file.type) || (ext && !ALLOWED_VIDEO_EXTENSIONS.has(ext))) {
    return {
      valid: false,
      error: 'Unsupported video type. Allowed formats: MP4, WebM, MOV, M4V.',
    };
  }

  if (file.size > MAX_VIDEO_SIZE_BYTES) {
    return {
      valid: false,
      error: 'Video file size must not exceed 50 MB.',
    };
  }

  return { valid: true, kind: 'video', error: null };
}

/**
 * Validates a primary media upload (video max 50 MB or image max 5 MB).
 * @param {File} file
 */
export function validateMediaUploadFile(file) {
  if (!file) {
    return { valid: false, kind: null, error: 'Please select a media file.' };
  }

  if (file.type.startsWith('video/')) {
    return validateVideoFile(file);
  }

  if (file.type.startsWith('image/')) {
    return validateImageFile(file);
  }

  return {
    valid: false,
    kind: null,
    error:
      'Unsupported file type. Upload a video (MP4, WebM, MOV, M4V up to 50 MB) or image (JPEG, PNG, WebP, AVIF up to 5 MB).',
  };
}
