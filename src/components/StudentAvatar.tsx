import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { STUDENT_AVATARS } from '../data/mockData';
import { Colors } from '../theme/colors';

interface StudentAvatarProps {
  name: string;
  size?: number;
  borderWidth?: number;
  borderColor?: string;
  fallbackBg?: string;
  fallbackColor?: string;
  fill?: boolean;
  image?: ImageSourcePropType;
  style?: ViewStyle;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function StudentAvatar({
  name,
  size = 40,
  borderWidth = 0,
  borderColor = Colors.white,
  fallbackBg = '#EDE9FE',
  fallbackColor = '#4C1D95',
  fill = false,
  image,
  style,
}: StudentAvatarProps) {
  const trimmed = name.trim();
  const firstWord = trimmed.split(/\s+/)[0] ?? '';
  const resolved = image ?? STUDENT_AVATARS[trimmed] ?? STUDENT_AVATARS[firstWord];
  const innerSize = Math.max(12, size - borderWidth * 2);

  return (
    <View
      style={[
        styles.wrap,
        fill
          ? styles.fillWrap
          : {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
        { backgroundColor: fallbackBg },
        borderWidth > 0 && { borderWidth, borderColor },
        style,
      ]}
    >
      {resolved ? (
        <Image
          source={resolved}
          fadeDuration={0}
          resizeMode="cover"
          style={
            fill
              ? styles.fillImg
              : {
                  width: innerSize,
                  height: innerSize,
                  borderRadius: innerSize / 2,
                }
          }
        />
      ) : (
        <Text
          style={[
            styles.initials,
            {
              color: fallbackColor,
              fontSize: fill ? 18 : Math.max(10, Math.round(size * 0.34)),
            },
          ]}
        >
          {getInitials(trimmed)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fillWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  fillImg: {
    width: '100%',
    height: '100%',
  },
  initials: {
    fontWeight: '700',
  },
});
