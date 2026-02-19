/**
 * Builds gallery into fixed 2-column pages. One video per page, preferred in left column.
 * Video preference: closest aspect ratio to 9:16 (0.5625) within lookahead, page-by-page.
 */

import type { GalleryItem, PageLayout } from '../types/gallery';

const TARGET_VIDEO_ASPECT = 9 / 16; // 0.5625

function videoScore(item: GalleryItem): number {
  const r = item.aspectRatio ?? 1;
  return Math.abs(r - TARGET_VIDEO_ASPECT);
}

/**
 * Pick the best video (closest to 9:16) in the lookahead window.
 * Tie-breaker: earlier in the list.
 */
function pickBestVideoInLookahead(
  remaining: GalleryItem[],
  lookahead: number,
): GalleryItem | null {
  const window = remaining.slice(0, lookahead);
  const videos = window.filter((x) => x.type === 'video');
  if (videos.length === 0) return null;
  let best = videos[0];
  let bestScore = videoScore(best);
  for (let i = 1; i < videos.length; i++) {
    const s = videoScore(videos[i]);
    if (s < bestScore) {
      bestScore = s;
      best = videos[i];
    }
  }
  return best;
}

/** Get first N images from remaining in order. */
function takeFirstNImages(remaining: GalleryItem[], n: number): GalleryItem[] {
  const out: GalleryItem[] = [];
  for (const item of remaining) {
    if (item.type === 'image') {
      out.push(item);
      if (out.length === n) break;
    }
  }
  return out;
}

/** Remove the three given items from remaining (by first occurrence of each _id). */
function removeThree(
  remaining: GalleryItem[],
  a: GalleryItem,
  b: GalleryItem,
  c: GalleryItem,
): GalleryItem[] {
  const ids = [a._id, b._id, c._id];
  const indices = ids.map((id) => remaining.findIndex((x) => x._id === id));
  const sorted = [...indices].sort((x, y) => y - x);
  const next = [...remaining];
  for (const idx of sorted) {
    if (idx >= 0) next.splice(idx, 1);
  }
  return next;
}

/**
 * Build pages from gallery items. Each page has left (hero), rightTop, rightBottom.
 * Only one video per page; video preferred in left column; else two images on right.
 */
export function buildPages(
  items: GalleryItem[],
  opts?: { lookahead?: number },
): PageLayout[] {
  const lookahead = opts?.lookahead ?? 12;
  const pages: PageLayout[] = [];
  let remaining = [...items];

  while (remaining.length >= 3) {
    const bestVideo = pickBestVideoInLookahead(remaining, lookahead);
    const firstTwoImages = takeFirstNImages(remaining, 2);

    if (bestVideo && firstTwoImages.length >= 2) {
      // Prefer video on left, two images on right
      pages.push({
        left: bestVideo,
        rightTop: firstTwoImages[0],
        rightBottom: firstTwoImages[1],
      });
      remaining = removeThree(
        remaining,
        bestVideo,
        firstTwoImages[0],
        firstTwoImages[1],
      );
    } else if (remaining.filter((x) => x.type === 'image').length >= 3) {
      // No video (or not enough images for video page): use 3 images
      const three = takeFirstNImages(remaining, 3);
      pages.push({
        left: three[0],
        rightTop: three[1],
        rightBottom: three[2],
      });
      remaining = removeThree(remaining, three[0], three[1], three[2]);
    } else {
      // Can't form a full page (e.g. 1 video + 1 image only)
      break;
    }
  }

  return pages;
}
