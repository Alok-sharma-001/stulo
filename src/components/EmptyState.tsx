import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, IconColors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { CircleIcon, IconName } from './Icon';
import { BrandButton } from './Motion';

interface EmptyStateProps {
  icon: IconName;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  onCtaPress?: () => void;
  compact?: boolean;
}

export function EmptyState({
  icon,
  title,
  subtitle,
  ctaLabel,
  onCtaPress,
  compact = false,
}: EmptyStateProps) {
  return (
    <View style={[styles.empty, compact && styles.compact]}>
      <View style={[styles.badgeOuter, compact && styles.badgeOuterCompact]}>
        <CircleIcon
          name={icon}
          bg={icon === 'search' ? IconColors.blue : IconColors.sky}
          size={compact ? 64 : 74}
          iconSize={compact ? 30 : 36}
        />
        <View style={styles.dotTopRight} />
        <View style={styles.dotBottomLeft} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>{subtitle}</Text>

      {ctaLabel && onCtaPress ? (
        <BrandButton
          label={ctaLabel}
          onPress={onCtaPress}
          height={46}
          style={{ marginTop: 20 }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: 36,
  },
  compact: {
    paddingTop: 32,
  },
  badgeOuter: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: 'rgba(176,151,208,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  badgeOuterCompact: {
    width: 84,
    height: 84,
    borderRadius: 42,
    marginBottom: 14,
  },
  dotTopRight: {
    position: 'absolute',
    right: 6,
    top: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.hl,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  dotBottomLeft: {
    position: 'absolute',
    left: 6,
    bottom: 8,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.pur,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  title: {
    fontSize: 19,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
    textAlign: 'center',
  },
  sub: {
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 6,
    textAlign: 'center',
    lineHeight: 20,
  },
});
