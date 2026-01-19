/**
 * utils/imageUtils.js
 * Helper utilities for handling images with basePath prefix
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Automatically prepends basePath to image paths (for GitHub Pages compatibility)
 * @param {string} imagePath - The image path (e.g., '/my-image.png')
 * @returns {string} - The full path with basePath prefix
 */
export function getImagePath(imagePath) {
  if (!imagePath) return '';
  if (imagePath.startsWith('http')) return imagePath; // External URLs unchanged
  if (imagePath.startsWith(basePath)) return imagePath; // Already has basePath
  return `${basePath}${imagePath}`;
}

/**
 * Get basePath value (useful for other utilities)
 * @returns {string} - The basePath or empty string
 */
export function getBasePath() {
  return basePath;
}
