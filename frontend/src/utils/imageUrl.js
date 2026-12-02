// Resolve a stored image value into a safe, renderable URL.
//
// Handles existing records + production safely WITHOUT changing data:
//  - absolute URLs (http/https, protocol-relative //, data:, blob:, and any
//    permanent CDN/Cloudinary URL) are returned unchanged
//  - relative backend paths (uploads/..., products/..., projects/...,
//    /uploads/..., public/..., plain filenames) are joined to the backend base
//  - empty / null / undefined / "null" / "undefined" / invalid -> '' (caller
//    can show a graceful placeholder; nothing is removed from the data)
//  - slashes normalized; no localhost assumption; path segments encoded once
//    (existing %-escapes preserved; no double-encoding)
//
// Backend base (no secrets; frontend-only):
//   VITE_BACKEND_URL  -> deployed backend origin (preferred for images)
//   falls back to VITE_API_URL with a trailing "/api" removed
//   falls back to '' (same-origin relative path)

const INVALID_STRINGS = new Set(['null', 'undefined', 'nan', 'none']);

const stripTrailingSlashes = (value) => value.replace(/\/+$/, '');
const stripLeadingSlashes = (value) => value.replace(/^\/+/, '');

const stripApiSuffix = (value) =>
  stripTrailingSlashes(value).replace(/\/api$/i, '').replace(/\/+$/, '');

// Absolute or already-encoded URLs we must not re-prefix or re-encode.
const isAbsoluteUrl = (value) =>
  /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ||   // scheme://...
  value.startsWith('//') ||                     // protocol-relative
  /^(data|blob):/i.test(value);                 // inline / object URLs

// Inline / object URLs that must never be re-based.
const isInlineUrl = (value) => /^(data|blob):/i.test(value);

// A stored absolute URL pointing at a local backend is NOT permanent; rebase
// its path onto the real backend base (never emit localhost in production).
const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]', '::1']);
const isLocalhostUrl = (value) => {
  try {
    const u = new URL(value, 'http://__placeholder__');
    return LOCAL_HOSTNAMES.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
};

const extractUrlPath = (value) => {
  try {
    const u = new URL(value, 'http://__placeholder__');
    return stripLeadingSlashes(u.pathname + (u.search || ''));
  } catch {
    return stripLeadingSlashes(value);
  }
};

const encodeSegment = (segment) => {
  if (segment === '') return segment;
  // Do not re-encode an already percent-encoded segment.
  if (/%[0-9a-f]{2}/i.test(segment)) return segment;
  return encodeURIComponent(segment);
};

const encodePath = (path) => path.split('/').map(encodeSegment).join('/');

export const getImageBackendBase = () => {
  const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};

  const viteBackend = (env.VITE_BACKEND_URL || '').trim();
  if (viteBackend) {
    return stripApiSuffix(stripTrailingSlashes(viteBackend));
  }

  const apiUrl = (env.VITE_API_URL || '').trim();
  if (apiUrl) {
    return stripApiSuffix(apiUrl);
  }

  return '';
};

export const resolveImageUrl = (image, baseUrl) => {
  if (image === null || image === undefined) return '';

  const raw = String(image).trim();
  if (raw === '') return '';
  if (INVALID_STRINGS.has(raw.toLowerCase())) return '';

  const base = stripTrailingSlashes(
    baseUrl !== undefined ? String(baseUrl || '').trim() : getImageBackendBase()
  );

  // Inline / object URLs: render as-is.
  if (isInlineUrl(raw)) return raw;

  // Absolute URL on a local host (old/dev record): rebase its path onto base.
  if (isAbsoluteUrl(raw) && !raw.startsWith('//') && isLocalhostUrl(raw)) {
    const localPath = extractUrlPath(raw);
    if (localPath === '') return '';
    const encodedLocal = encodePath(localPath);
    return base ? `${base}/${encodedLocal}` : `/${encodedLocal}`;
  }

  // Other absolute / permanent URLs (http/https, protocol-relative, CDN,
  // Cloudinary, ...): render as-is; nothing is rewritten.
  if (isAbsoluteUrl(raw)) return raw;

  const path = stripLeadingSlashes(raw);
  if (path === '') return '';
  if (INVALID_STRINGS.has(path.toLowerCase())) return '';

  // Only encode the stored path; leave scheme/origin/base untouched.
  const encodedPath = encodePath(path);
  return base ? `${base}/${encodedPath}` : `/${encodedPath}`;
};

export default resolveImageUrl;
