import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { STUDENT_AVATARS } from '../data/mockData';
import { AVATAR_GRADIENTS, Colors, ORG_COLORS } from '../theme/colors';

interface GradientAvatarProps {
  name: string;
  index?: number;
  size?: number;
  fontSize?: number;
  isTop?: boolean;
  image?: ImageSourcePropType;
  style?: ViewStyle;
}

export function GradientAvatar({
  name,
  index = 0,
  size = 56,
  fontSize = 20,
  isTop = false,
  image,
  style,
}: GradientAvatarProps) {
  const colors = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];
  const innerSize = isTop ? size - 4 : size;
  const resolvedImage = image ?? STUDENT_AVATARS[name];

  return (
    <View
      style={[
        styles.wrap,
        { width: size, height: size, borderRadius: size / 2 },
        isTop && styles.topRing,
        style,
      ]}
    >
      {resolvedImage ? (
        <Image
          source={resolvedImage}
          fadeDuration={0}
          style={{
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
          }}
        />
      ) : (
        <LinearGradient
          colors={[colors[0], colors[1]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.grad,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
            },
          ]}
        >
          <Text style={[styles.letter, { fontSize }]}>{name[0] ?? 'S'}</Text>
        </LinearGradient>
      )}
    </View>
  );
}

interface MutualStackProps {
  count?: number;
  size?: number;
  overlap?: number;
}

export function MutualStack({
  count = 3,
  size = 18,
  overlap = -6,
}: MutualStackProps) {
  const names = ['Sana Khan', 'Vivaan Shah', 'Anika Das', 'Diya Nair'];
  return (
    <View style={styles.msRow}>
      {Array.from({ length: count }).map((_, i) => {
        const photo = STUDENT_AVATARS[names[i % names.length]];
        return (
          <Image
            key={i}
            source={photo}
            fadeDuration={0}
            style={[
              styles.msDot,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                marginLeft: i === 0 ? 0 : overlap,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

interface OrgAvatarProps {
  org: string;
  index: number;
  size?: number;
  fontSize?: number;
}

export function OrgAvatar({
  org,
  index,
  size = 28,
  fontSize = 12,
}: OrgAvatarProps) {
  const pair = ORG_COLORS[index % ORG_COLORS.length];
  return (
    <View
      style={[
        styles.orgAv,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: pair.bg,
        },
      ]}
    >
      <Text style={[styles.orgText, { color: pair.fg, fontSize }]}>
        {org[0] ?? 'O'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  topRing: {
    borderWidth: 2,
    borderColor: Colors.hl,
    backgroundColor: Colors.white,
  },
  grad: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: Colors.white,
    fontWeight: '700',
  },
  msRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 6,
  },
  msDot: {
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  orgAv: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  orgText: {
    fontWeight: '700',
  },
});
