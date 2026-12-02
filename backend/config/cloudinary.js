// Permanent image storage.
//
// Preferred: Cloudinary (already-configured provider) -> store permanent
// https `secure_url`. Falls back to existing local `uploads/<folder>/<name>`
// behavior when Cloudinary isn't configured OR upload fails, so local dev,
// current setups, and existing records keep working. Never throws.
//
// No DB schema change: a single string URL/path is stored, as before.
// No secrets are exposed to any frontend; credentials read server-side here.

const cloudinary = require('cloudinary').v2;
const fs = require('fs-extra');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
  // CLOUDINARY_URL, if provided, is picked up automatically by the SDK.
});

const isCloudinaryConfigured = () => {
  if (process.env.CLOUDINARY_URL) return true;
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
};

/**
 * Persist an uploaded multer file and return the string to store in MongoDB.
 * @param {object} file multer file (diskStorage; uses file.path / file.filename)
 * @param {'products'|'projects'|string} folder upload subfolder
 * @returns {Promise<string>} permanent Cloudinary URL OR local uploads/... path
 */
const saveUploadedImage = async (file, folder = 'products') => {
  if (!file) return '';

  const localRelativePath = `uploads/${folder}/${file.filename}`;

  if (!isCloudinaryConfigured()) {
    return localRelativePath;
  }

  try {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: `saptraj/${folder}`,
      resource_type: 'image',
      secure: true,
    });

    // Local temp copy no longer needed once permanently stored.
    try {
      await fs.remove(file.path);
    } catch (_) {
      /* ignore cleanup errors */
    }

    if (result && result.secure_url) return result.secure_url;
    return localRelativePath;
  } catch (error) {
    // Graceful: keep local copy + existing behavior; don't break upload.
    console.error('Cloudinary upload failed, falling back to local storage:', error.message || error);
    return localRelativePath;
  }
};

module.exports = { cloudinary, isCloudinaryConfigured, saveUploadedImage };
