/**
 * Full-screen overlay that shows a single gallery item (image or video) in front.
 * Whitish overlay; tap anywhere to close.
 */

import React, { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Video from 'react-native-video';

import type { GalleryItem } from '../types';
import {
  imageProcessedUrl,
  imageOriginalUrl,
  videoProcessedUrl,
  videoOriginalUrl,
  videoThumbnailProcessedUrl,
} from '../utils/cdnUrls';

type MediaOverlayProps = {
  visible: boolean;
  item: GalleryItem | null;
  onClose: () => void;
};

function OverlayImage({ item }: { item: GalleryItem }): React.JSX.Element {
  const [useFallback, setUseFallback] = useState(false);
  const uri = useFallback ? imageOriginalUrl(item.src) : imageProcessedUrl(item.src);

  return (
    <Image
      source={{ uri }}
      style={styles.media}
      resizeMode="contain"
      accessibilityLabel={item.alt}
      onError={() => setUseFallback(true)}
    />
  );
}

function OverlayVideo({ item }: { item: GalleryItem }): React.JSX.Element {
  const [useFallback, setUseFallback] = useState(false);
  const uri = useFallback
    ? videoOriginalUrl(item.src)
    : videoProcessedUrl(item.src);
  const posterUri = videoThumbnailProcessedUrl(item.src);

  return (
    <Video
      source={{ uri }}
      style={styles.media}
      resizeMode="contain"
      poster={posterUri}
      posterResizeMode="contain"
      repeat
      paused={false}
      muted={false}
      playInBackground={false}
      onError={() => setUseFallback(true)}
      controls={true}
    />
  );
}

export function MediaOverlay({
  visible,
  item,
  onClose,
}: MediaOverlayProps): React.JSX.Element | null {
  const insets = useSafeAreaInsets();

  if (!visible || item == null) {
    return null;
  }

  return (
    <Modal
      visible={true}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={styles.content}>
          {item.type === 'image' ? (
            <Pressable style={styles.mediaFill} onPress={onClose}>
              <OverlayImage item={item} />
            </Pressable>
          ) : (
            <OverlayVideo item={item} />
          )}
        </View>
        <Pressable
          style={[styles.closeButton, { top: insets.top + 8 }]}
          onPress={onClose}
          accessibilityLabel="Close"
          accessibilityRole="button"
        >
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.94)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
  },
  mediaFill: {
    flex: 1,
    width: '100%',
  },
  media: {
    width: '100%',
    height: '100%',
    minHeight: 200,
  },
  closeButton: {
    position: 'absolute',
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#333',
    fontSize: 22,
    fontWeight: '300',
  },
});
