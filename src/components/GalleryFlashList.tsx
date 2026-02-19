/**
 * Horizontal FlashList of gallery pages (2-column layout per page).
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';

import type { GalleryItem, PageLayout } from '../types';
import { fetchGallery, buildPages } from '../utils';
import { GalleryPage } from './GalleryPage';
import { MediaOverlay } from './MediaOverlay';

export function GalleryFlashList(): React.JSX.Element {
  const { width: pageWidth, height: pageHeight } = useWindowDimensions();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const gallery = await fetchGallery();
      setItems(gallery);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load gallery');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const pages = useMemo(() => buildPages(items, { lookahead: 12 }), [items]);
  const listRef = useRef<FlashList<PageLayout>>(null);

  const handleItemPress = useCallback((item: GalleryItem) => {
    setSelectedItem(item);
  }, []);

  const handleNextPageHintPress = useCallback(() => {
    listRef.current?.scrollToIndex({ index: 1, animated: true });
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: PageLayout; index: number }) => (
      <GalleryPage
        page={item}
        pageWidth={pageWidth}
        pageHeight={pageHeight}
        onItemPress={handleItemPress}
        showNextPageHint={index === 0 && pages.length > 1}
        onNextPageHintPress={handleNextPageHintPress}
      />
    ),
    [pageWidth, pageHeight, handleItemPress, pages.length, handleNextPageHintPress],
  );

  const keyExtractor = useCallback(
    (item: PageLayout, index: number) =>
      `page-${index}-${item.left._id}-${item.rightTop._id}-${item.rightBottom._id}`,
    [],
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={styles.message}>Loading gallery…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (pages.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>No pages to show</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlashList
        ref={listRef}
        data={pages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        estimatedItemSize={pageWidth}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={pageWidth}
        snapToAlignment="start"
        decelerationRate="fast"
      />
      <MediaOverlay
        visible={selectedItem != null}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  message: {
    marginTop: 12,
    fontSize: 16,
    color: '#333',
  },
  error: {
    fontSize: 16,
    color: '#c00',
    textAlign: 'center',
  },
});
