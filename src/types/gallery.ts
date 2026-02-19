/**
 * Gallery item from the API. src is a filename; full URLs are built via CDN helpers.
 */
export type GalleryItem = {
  _id: string;
  type: 'image' | 'video';
  src: string;
  alt?: string;
  aspectRatio?: number;
};

/** Raw API response for the destinations/experience gallery endpoint. */
export type GalleryApiResponse = {
  status: string;
  message: string;
  data: {
    _id: string;
    gallery: GalleryItem[];
  };
};

/** Type guard: check if value is a valid GalleryItem. */
export function isGalleryItem(value: unknown): value is GalleryItem {
  if (value == null || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item._id === 'string' &&
    (item.type === 'image' || item.type === 'video') &&
    typeof item.src === 'string'
  );
}

/** Narrow gallery array from API (filters invalid items). */
export function parseGalleryItems(raw: unknown): GalleryItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isGalleryItem);
}

/** One page of the gallery: 2-column layout (left hero + right stacked). */
export type PageLayout = {
  left: GalleryItem;
  rightTop: GalleryItem;
  rightBottom: GalleryItem;
};
