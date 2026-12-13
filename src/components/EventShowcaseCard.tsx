import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { formatInr } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { EventItem } from '../types';
import { Icon } from './Icon';
import { AnimatedPressable } from './Motion';

interface EventShowcaseCardProps {
  event: EventItem;
  width: number;
  saved?: boolean;
  onPress: (eventId: number) => void;
  onToggleSave?: (eventId: number) => void;
}

export function EventShowcaseCard({
  event,
  width,
  saved = false,
  onPress,
  onToggleSave,
}: EventShowcaseCardProps) {
  const imageHeight = Math.round(width * 0.98);

  const overlineLabel =
    event.prize > 0
      ? event.fee === 0
        ? 'FREE ENTRY'
        : `ENTRY ${formatInr(event.fee)}`
      : event.fee === 0
        ? 'CAMPUS PASS'
        : 'ENTRY PASS';

  const heroStatLabel =
    event.prize > 0
      ? `WIN ${formatInr(event.prize)}`
      : event.fee === 0
        ? 'FREE ENTRY'
        : `AT ${formatInr(event.fee)}`;

  const cornerTag = event.mode === 'Online' ? 'ONLINE' : `${event.days}D`;
  const subtitleText = event.venue
    ? `${event.type} · ${event.venue}`
    : `${event.type} · ${event.org}`;

  return (
    <AnimatedPressable
      style={[styles.wrap, { width }]}
      onPress={() => onPress(event.id)}
      accessibilityRole="button"
      accessibilityLabel={event.title}
    >
      <View style={[styles.imageFrame, { width, height: imageHeight }]}>
        <Image
          source={event.poster}
          fadeDuration={0}
          resizeMode="cover"
          style={{ width, height: imageHeight }}
        />

        <LinearGradient
          colors={[
            'rgba(12,6,34,0.12)',
            'rgba(12,6,34,0)',
            'rgba(12,6,34,0.88)',
          ]}
          locations={[0, 0.44, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.posterOverlay}>
          <View style={styles.topActions}>
            <Pressable
              style={styles.heartBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onPress={(ev) => {
                ev.stopPropagation();
                onToggleSave?.(event.id);
              }}
              accessibilityLabel="Save event"
            >
              <Icon
                name="heart"
                size={16}
                color={saved ? '#FB7185' : Colors.white}
                fill={saved ? '#FB7185' : 'none'}
              />
            </Pressable>
          </View>

          <View style={styles.bottomRow}>
            <View style={styles.offerCol}>
              <Text style={styles.overlineText} numberOfLines={1}>
                {overlineLabel}
              </Text>
              <Text
                style={[
                  styles.heroStatText,
                  width < 145 && { fontSize: 14, lineHeight: 17 },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                {heroStatLabel}
              </Text>
            </View>
            <Text style={styles.cornerTag} numberOfLines={1}>
              {cornerTag}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {event.title}
        </Text>
        <View style={styles.metaRow}>
          <View style={styles.greenCircle}>
            <Icon name="star" size={9} color={Colors.white} />
          </View>
          <Text style={styles.metaText} numberOfLines={1}>
            {event.days}d left · {event.mode}
          </Text>
        </View>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitleText}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: 'transparent',
  },
  imageFrame: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1E1B4B',
    ...Shadows.card,
  },
  posterOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 9,
    justifyContent: 'space-between',
  },
  topActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  heartBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(15,8,40,0.34)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 4,
  },
  offerCol: {
    flex: 1,
    minWidth: 0,
  },
  overlineText: {
    fontSize: 10,
    fontFamily: Fonts.displayBold,
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 0.3,
  },
  heroStatText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
    letterSpacing: -0.2,
  },
  cornerTag: {
    fontSize: 9.5,
    fontFamily: Fonts.bodySemiBold,
    color: 'rgba(255,255,255,0.72)',
    letterSpacing: 0.2,
  },
  details: {
    paddingTop: 7,
    paddingHorizontal: 2,
  },
  title: {
    fontSize: 14,
    lineHeight: 18,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  greenCircle: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.ink,
  },
  subtitle: {
    marginTop: 1,
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
});
