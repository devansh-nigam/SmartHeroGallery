/**
 * Circular button with white border and pink right arrow.
 * Shown on the first page to indicate more pages to the right.
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const SIZE = 44;
const BORDER_WIDTH = 2.5;
const PINK = '#E91E8C';
const CHEVRON_BOX = 30;

type NextPageHintProps = {
  onPress?: () => void;
};

export function NextPageHint({ onPress }: NextPageHintProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.circle,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityLabel="More pages to the right"
      accessibilityRole="button"
    >
      <View style={styles.chevronBox}>
        <Text style={styles.chevron}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: PINK,
    borderWidth: BORDER_WIDTH,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  chevronBox: {
    width: CHEVRON_BOX,
    height: CHEVRON_BOX,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevron: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '300',
    width: CHEVRON_BOX,
    lineHeight: CHEVRON_BOX,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
