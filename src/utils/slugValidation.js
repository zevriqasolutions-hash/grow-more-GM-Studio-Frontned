const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROUTE_SLUG_REGEX = /^\/$|^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/;
const PAGE_KEY_REGEX = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;

/**
 * Moderates live slug input while typing:
 * - lowercases characters
 * - converts spaces, &, _, / to hyphens
 * - strips disallowed symbols
 * - collapses repeated hyphens and trims leading hyphens
 */
export function moderateSlugInput(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[\s&_/]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+/, '');
}

/**
 * Finalizes a slug (on blur or submit) by trimming leading/trailing hyphens.
 */
export function finalizeSlug(value) {
  return moderateSlugInput(value).replace(/-+$/g, '');
}

/**
 * Validates a standard slug value (category, subcategory, or content item).
 */
export function validateSlug(value, { required = false, maxLength = 255 } = {}) {
  const raw = String(value || '').trim();
  const moderated = finalizeSlug(raw);

  if (!raw) {
    if (required) {
      return { valid: false, value: '', error: 'Slug is required.' };
    }
    return { valid: true, value: '', error: '' };
  }

  if (moderated.length < 2) {
    return {
      valid: false,
      value: moderated,
      error: 'Slug must contain at least 2 lowercase letters or numbers (e.g., my-item).',
    };
  }

  if (moderated.length > maxLength) {
    return {
      valid: false,
      value: moderated,
      error: `Slug must not exceed ${maxLength} characters.`,
    };
  }

  if (!SLUG_REGEX.test(moderated)) {
    return {
      valid: false,
      value: moderated,
      error: 'Slug must contain lowercase letters, numbers, and hyphens only.',
    };
  }

  return { valid: true, value: moderated, error: '' };
}

/**
 * Moderates live CMS route slug input (e.g. "/" or "/about-us").
 */
export function moderateRouteSlugInput(value) {
  let next = String(value || '')
    .toLowerCase()
    .replace(/[\s&_]+/g, '-')
    .replace(/[^a-z0-9/-]/g, '')
    .replace(/\/+/g, '/')
    .replace(/-+/g, '-')
    .replace(/\/-+/g, '/');

  if (next && !next.startsWith('/')) {
    next = `/${next}`;
  }
  return next;
}

export function finalizeRouteSlug(value) {
  const moderated = moderateRouteSlugInput(value).replace(/-+\//g, '/').replace(/-+$/g, '');
  if (moderated.length > 1) {
    return moderated.replace(/\/+$/g, '') || '/';
  }
  return moderated;
}

export function validateRouteSlug(value, { maxLength = 200 } = {}) {
  const moderated = finalizeRouteSlug(value);
  if (!moderated) {
    return { valid: false, value: '', error: 'Route slug is required.' };
  }
  if (moderated.length > maxLength) {
    return { valid: false, value: moderated, error: `Route slug must not exceed ${maxLength} characters.` };
  }
  if (!ROUTE_SLUG_REGEX.test(moderated)) {
    return {
      valid: false,
      value: moderated,
      error: 'Route slug must be "/" or start with "/" using lowercase letters, numbers, and hyphens.',
    };
  }
  return { valid: true, value: moderated, error: '' };
}

export function moderatePageKeyInput(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_-]/g, '')
    .replace(/^[-_]+/, '');
}

export function validatePageKey(value) {
  const moderated = moderatePageKeyInput(value).replace(/[-_]+$/g, '');
  if (moderated.length < 2) {
    return { valid: false, value: moderated, error: 'Page key must be at least 2 characters.' };
  }
  if (!PAGE_KEY_REGEX.test(moderated)) {
    return {
      valid: false,
      value: moderated,
      error: 'Page key can only contain lowercase letters, numbers, hyphens, and underscores.',
    };
  }
  return { valid: true, value: moderated, error: '' };
}
