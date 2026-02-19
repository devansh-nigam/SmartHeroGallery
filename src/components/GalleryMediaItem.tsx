/**
 * Single gallery item: Image or Video player.
 */

import React, { useCallback, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Video from 'react-native-video';

import type { GalleryItem } from '../types';
import {
  imageProcessedUrl,
  imageOriginalUrl,
  videoProcessedUrl,
  videoOriginalUrl,
  videoThumbnailProcessedUrl,
} from '../utils/cdnUrls';

const ITEM_HEIGHT = 280;

type GalleryMediaItemProps = {
  item: GalleryItem;
};

function GalleryImage({ item }: { item: GalleryItem }): React.JSX.Element {
  const [useFallback, setUseFallback] = useState(false);
  const uri = useFallback ? imageOriginalUrl(item.src) : imageProcessedUrl(item.src);
  const onError = useCallback(() => setUseFallback(true), []);

  return (
    <Image
      source={{ uri }}
      style={styles.media}
      resizeMode="cover"
      accessibilityLabel={item.alt}
      onError={onError}
    />
  );
}

function GalleryVideoPlayer({ item }: { item: GalleryItem }): React.JSX.Element {
  const [useVideoFallback, setUseVideoFallback] = useState(false);
  const videoUri = useVideoFallback
    ? videoOriginalUrl(item.src)
    : videoProcessedUrl(item.src);
  const posterUri = videoThumbnailProcessedUrl(item.src);

  return (
    <View style={styles.videoWrap}>
      <Video
        source={{ uri: videoUri }}
        style={styles.media}
        resizeMode="cover"
        poster={posterUri}
        posterResizeMode="cover"
        repeat
        muted={false}
        playInBackground={false}
        onError={() => setUseVideoFallback(true)}
      />
    </View>
  );
}

const GalleryMediaItemComponent = function GalleryMediaItem({
  item,
}: GalleryMediaItemProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.mediaWrap}>
        {item.type === 'image' ? (
          <GalleryImage item={item} />
        ) : (
          <GalleryVideoPlayer item={item} />
        )}
      </View>
    </View>
  );
};

export const GalleryMediaItem = React.memo(GalleryMediaItemComponent);

type GalleryTileProps = {
  item: GalleryItem;
  onPress?: (item: GalleryItem) => void;
};

/** Single tile that fills its container (for use in 2-column page layout). */
export function GalleryTile({ item, onPress }: GalleryTileProps): React.JSX.Element {
  const content =
    item.type === 'image' ? (
      <GalleryImage item={item} />
    ) : (
      <GalleryVideoPlayer item={item} />
    );

  return (
    <View style={styles.tileFill}>
      {content}
      {onPress ? (
        <Pressable
          style={[StyleSheet.absoluteFill, styles.tapOverlay]}
          onPress={() => onPress(item)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  mediaWrap: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  media: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  videoWrap: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  tileFill: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tapOverlay: {
    backgroundColor: 'transparent',
  },
});

export const GALLERY_ITEM_HEIGHT = ITEM_HEIGHT + 12 + 12; // padding
