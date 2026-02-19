/**
 * Fetch gallery from API and return typed GalleryItem[].
 */

import { GALLERY_ENDPOINT } from '../constants/api';
import type { GalleryApiResponse } from '../types/gallery';
import type { GalleryItem } from '../types/gallery';
import { parseGalleryItems } from '../types/gallery';

export async function fetchGallery(): Promise<GalleryItem[]> {
  const res = await fetch(GALLERY_ENDPOINT);
  const json: unknown = await res.json();

  if (res.ok && json != null && typeof json === 'object' && 'data' in json) {
    const data = (json as GalleryApiResponse).data;
    return parseGalleryItems(data?.gallery);
  }

  return [];
}
