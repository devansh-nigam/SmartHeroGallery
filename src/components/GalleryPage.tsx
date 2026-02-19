/**
 * One page of the gallery: 2-column layout.
 * Left = one hero tile, Right = two stacked tiles (equal height).
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';

import type { GalleryItem, PageLayout } from '../types';
import { GalleryTile } from './GalleryMediaItem';
import { NextPageHint } from './NextPageHint';

const GAP = 6;

type GalleryPageProps = {
  page: PageLayout;
  pageWidth: number;
  pageHeight: number;
  onItemPress?: (item: GalleryItem) => void;
  showNextPageHint?: boolean;
  onNextPageHintPress?: () => void;
};

export const GalleryPage = React.memo(function GalleryPage({
  page,
  pageWidth,
  pageHeight,
  onItemPress,
  showNextPageHint,
  onNextPageHintPress,
}: GalleryPageProps): React.JSX.Element {
  return (
    <View style={[styles.container, { width: pageWidth, height: pageHeight }]}>
      <View style={styles.left}>
        <GalleryTile item={page.left} onPress={onItemPress} />
      </View>
      <View style={styles.right}>
        <View style={styles.rightTop}>
          <GalleryTile item={page.rightTop} onPress={onItemPress} />
        </View>
        <View style={styles.rightBottom}>
          <GalleryTile item={page.rightBottom} onPress={onItemPress} />
        </View>
      </View>
      {showNextPageHint ? (
        <View style={styles.hintOverlay} pointerEvents="box-none">
          <NextPageHint onPress={onNextPageHintPress} />
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: GAP,
    paddingVertical: GAP,
  },
  left: {
    flex: 1,
    marginRight: GAP / 2,
  },
  right: {
    flex: 1,
    marginLeft: GAP / 2,
    flexDirection: 'column',
  },
  rightTop: {
    flex: 1,
    marginBottom: GAP / 2,
  },
  rightBottom: {
    flex: 1,
    marginTop: GAP / 2,
  },
  hintOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 20,
  },
});
