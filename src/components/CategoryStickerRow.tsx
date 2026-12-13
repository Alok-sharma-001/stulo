import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Fonts } from '../theme/typography';

const COLORS = {
  ink: '#0B0B0B',
  white: '#FFFFFF',
};

const PRESS_OFFSET = 4;

export interface StickerCategoryItem {
  key: string;
  label: string;
  image: ImageSourcePropType;
  bg: string;
  border: string;
  shadow: string;
  tilt: number;
  tag: string | null;
  count: string;
}

const CATEGORIES: StickerCategoryItem[] = [
  {
    key: 'internships',
    label: 'Internships',
    image: require('../../assets/images/cat-internships.png'),
    bg: '#342073',
    border: '#A855F7',
    shadow: '#C084FC',
    tilt: -3,
    tag: 'HOT',
    count: '240+',
  },
  {
    key: 'jobs',
    label: 'Jobs',
    image: require('../../assets/images/cat-jobs.png'),
    bg: '#106A5A',
    border: '#10B981',
    shadow: '#34D399',
    tilt: 2,
    tag: 'NEW',
    count: '180+',
  },
  {
    key: 'competitions',
    label: 'Competitions',
    image: require('../../assets/images/cat-competitions.png'),
    bg: '#AA6C15',
    border: '#F59E0B',
    shadow: '#FBBF24',
    tilt: -2,
    tag: 'LIVE',
    count: '35',
  },
  {
    key: 'mocktests',
    label: 'Mock Tests',
    image: require('../../assets/images/cat-mocktests.png'),
    bg: '#2A4B69',
    border: '#3B82F6',
    shadow: '#60A5FA',
    tilt: 3,
    tag: null,
    count: '90+',
  },
  {
    key: 'mockinterviews',
    label: 'Interviews',
    image: require('../../assets/images/cat-interviews.png'),
    bg: '#5B2172',
    border: '#EC4899',
    shadow: '#F472B6',
    tilt: -2,
    tag: null,
    count: '45+',
  },
  {
    key: 'hackathons',
    label: 'Hackathons',
    image: require('../../assets/images/cat-hackathons.png'),
    bg: '#9A3412',
    border: '#F97316',
    shadow: '#FB923C',
    tilt: 2,
    tag: 'HOT',
    count: '12',
  },
  {
    key: 'mentorships',
    label: 'Mentorships',
    image: require('../../assets/images/cat-mentorships.png'),
    bg: '#115E59',
    border: '#14B8A6',
    shadow: '#2DD4BF',
    tilt: -3,
    tag: 'TOP',
    count: '60+',
  },
  {
    key: 'courses',
    label: 'Courses',
    image: require('../../assets/images/cat-courses.png'),
    bg: '#1E3A8A',
    border: '#6366F1',
    shadow: '#818CF8',
    tilt: 2,
    tag: null,
    count: '110+',
  },
  {
    key: '100days',
    label: '100 Days Code',
    image: require('../../assets/images/cat-100days.png'),
    bg: '#3F6212',
    border: '#84CC16',
    shadow: '#A3E635',
    tilt: -2,
    tag: 'PRO',
    count: '100D',
  },
];

interface StickerCardProps {
  item: StickerCategoryItem;
  width: number;
  onPress?: (key: string) => void;
}

function StickerCard({ item, width, onPress }: StickerCardProps) {
  return (
    <View style={[styles.slot, { width }]}>
      {/* Hard offset shadow layer works identically across iOS, Android, and Web */}
      <View style={[styles.shadowLayer, { backgroundColor: item.shadow }]} />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.label}, ${item.count} open`}
        onPress={() => onPress?.(item.key)}
        style={({ pressed }) => [
          Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
          styles.card,
          { backgroundColor: item.bg, borderColor: item.border },
          pressed && {
            transform: [
              { translateX: PRESS_OFFSET },
              { translateY: PRESS_OFFSET },
            ],
          },
        ]}
      >
        {item.tag ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        ) : null}

        <View style={styles.iconCircle}>
          <Image
            source={item.image}
            fadeDuration={0}
            resizeMode="contain"
            style={styles.iconImage}
          />
        </View>

        <Text
          style={styles.label}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.78}
        >
          {item.label}
        </Text>

        <View style={styles.countPill}>
          <Text style={styles.countText}>{item.count}</Text>
        </View>
      </Pressable>
    </View>
  );
}

interface CategoryStickerRowProps {
  hPad: number;
  compact?: boolean;
  onCategoryPress?: (key: string) => void;
}

export function CategoryStickerRow({
  hPad,
  compact = false,
  onCategoryPress,
}: CategoryStickerRowProps) {
  const cardWidth = compact ? 82 : 88;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      contentContainerStyle={[
        styles.row,
        {
          paddingHorizontal: hPad,
          paddingRight: hPad + PRESS_OFFSET,
        },
      ]}
      style={{ marginHorizontal: -hPad }}
    >
      {CATEGORIES.map((item) => (
        <StickerCard
          key={item.key}
          item={item}
          width={cardWidth}
          onPress={onCategoryPress}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 13,
    paddingTop: 12,
    paddingBottom: 10,
  },
  slot: {
    position: 'relative',
  },
  shadowLayer: {
    position: 'absolute',
    top: PRESS_OFFSET,
    left: PRESS_OFFSET,
    right: -PRESS_OFFSET,
    bottom: -PRESS_OFFSET,
    borderRadius: 14,
  },
  card: {
    borderWidth: 2,
    borderRadius: 14,
    paddingTop: 13,
    paddingBottom: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  tag: {
    position: 'absolute',
    top: -10,
    right: -6,
    zIndex: 2,
    backgroundColor: COLORS.ink,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  tagText: {
    fontSize: 10,
    fontFamily: Fonts.displayExtraBold,
    color: COLORS.white,
    letterSpacing: 0.3,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    overflow: 'hidden',
  },
  iconImage: {
    width: 34,
    height: 34,
  },
  label: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: COLORS.white,
    maxWidth: '100%',
  },
  countPill: {
    marginTop: 5,
    backgroundColor: COLORS.ink,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 1.5,
  },
  countText: {
    fontSize: 10.5,
    fontFamily: Fonts.displayExtraBold,
    color: COLORS.white,
  },
});
