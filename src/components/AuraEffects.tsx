import React from 'react';
import { ImageSourcePropType, StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../theme/colors';
import { GradientAvatar } from './Avatar';
import { Icon } from './Icon';

export type AuraRingMode = 'crown' | 'flame' | 'bronze' | 'rising';

interface AuraAvatarRingProps {
  name: string;
  index: number;
  size?: number;
  fontSize?: number;
  mode: AuraRingMode;
  image?: ImageSourcePropType;
  showCrown?: boolean;
  style?: ViewStyle;
}

export function AuraAvatarRing({
  name,
  index,
  size = 58,
  fontSize = 22,
  mode,
  image,
  showCrown = false,
  style,
}: AuraAvatarRingProps) {
  const ringBorderColor =
    mode === 'crown'
      ? '#FACC15'
      : mode === 'flame'
      ? '#FB923C'
      : mode === 'bronze'
      ? '#D97706'
      : Colors.line;

  const crownColor =
    mode === 'crown'
      ? '#FACC15'
      : mode === 'bronze'
      ? '#D97706'
      : '#94A3B8';

  return (
    <View style={[styles.container, style]}>
      {showCrown && (
        <View style={styles.crownTop}>
          <Icon name="crown" size={18} color={crownColor} />
        </View>
      )}

      <View
        style={[
          styles.avatarFrame,
          {
            borderRadius: (size + 8) / 2,
            borderColor: ringBorderColor,
            borderWidth: mode === 'rising' ? 2 : 2.5,
          },
          mode === 'crown' && styles.goldShadow,
          mode === 'flame' && styles.flameShadow,
        ]}
      >
        <GradientAvatar
          name={name}
          index={index}
          size={size}
          fontSize={fontSize}
          image={image}
        />
      </View>
    </View>
  );
}

interface AnimatedProgressBarProps {
  percent: number;
  colors: [string, string] | [string, string, string];
  height?: number;
  trackColor?: string;
  delay?: number;
}

export function AnimatedProgressBar({
  percent,
  colors,
  height = 5,
  trackColor = '#EDE9F8',
}: AnimatedProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <View
      style={[
        styles.track,
        { height, borderRadius: height / 2, backgroundColor: trackColor },
      ]}
    >
      <View
        style={{
          width: `${clamped}%`,
          height: '100%',
          borderRadius: height / 2,
          overflow: 'hidden',
        }}
      >
        <LinearGradient
          colors={colors as [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 6,
  },
  crownTop: {
    position: 'absolute',
    top: -10,
    zIndex: 5,
  },
  avatarFrame: {
    padding: 2,
    backgroundColor: Colors.white,
  },
  goldShadow: {
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  flameShadow: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 3,
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
});
