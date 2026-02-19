/**
 * Build full CDN URLs from filename (src). Used for images and video assets.
 */

import {
  CDN_BASE,
  PREVIEW_PREFIX,
  PROCESSED_MOBILE_PREFIX,
} from '../constants/cdn';

/** Processed image (primary). */
export function imageProcessedUrl(src: string): string {
  return CDN_BASE + PROCESSED_MOBILE_PREFIX + src;
}

/** Original image (fallback when processed fails). */
export function imageOriginalUrl(src: string): string {
  return CDN_BASE + '/' + src;
}

/** Preview placeholder (show first; skip if it fails). */
export function imagePreviewUrl(src: string): string {
  return CDN_BASE + PREVIEW_PREFIX + src;
}

/** Processed video file. */
export function videoProcessedUrl(src: string): string {
  return CDN_BASE + PROCESSED_MOBILE_PREFIX + src;
}

/** Original video (fallback). */
export function videoOriginalUrl(src: string): string {
  return CDN_BASE + '/' + src;
}

/** Video thumbnail: poster filename is src + ".webp". */
export function videoThumbnailProcessedUrl(src: string): string {
  return CDN_BASE + PROCESSED_MOBILE_PREFIX + src + '.webp';
}

export function videoThumbnailOriginalUrl(src: string): string {
  return CDN_BASE + '/' + src + '.webp';
}

export function videoThumbnailPreviewUrl(src: string): string {
  return CDN_BASE + PREVIEW_PREFIX + src + '.webp';
}
