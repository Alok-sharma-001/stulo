import React from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { ScreenName } from '../types';
import { AnimatedPressable } from './Motion';

interface PromoSlide {
  key: string;
  title: string;
  subtitle: string;
  cta: string;
  colors: [string, string];
  subColor: string;
  glowColor: string;
  image: ImageSourcePropType;
  targetScreen?: ScreenName;
  eventId?: number;
}

const PROMO_SLIDES: PromoSlide[] = [
  {
    key: 'aura-perks',
    title: 'Unlock Campus\nAura Perks!',
    subtitle: 'Rank #7 · 128 pts ready to claim',
    cta: 'CLAIM PERKS',
    colors: ['#071D5C', '#0D2E8C'],
    subColor: '#BFDBFE',
    glowColor: 'rgba(96, 165, 250, 0.22)',
    image: require('../../assets/images/cat-competitions.png'),
    targetScreen: 'comm',
  },
  {
    key: 'code-sprint',
    title: '24H Code Sprint\nGrand Finale!',
    subtitle: 'Win prizes worth ₹25,000 live',
    cta: 'JOIN SPRINT',
    colors: ['#5C112B', '#881337'],
    subColor: '#FECDD3',
    glowColor: 'rgba(251, 113, 133, 0.22)',
    image: require('../../assets/images/cat-hackathons.png'),
    eventId: 0,
  },
  {
    key: 'summer-interns',
    title: 'Summer Intern\nFast-Track!',
    subtitle: '240+ campus roles open now',
    cta: 'APPLY NOW',
    colors: ['#2E1065', '#5B21B6'],
    subColor: '#DDD6FE',
    glowColor: 'rgba(192, 132, 252, 0.24)',
    image: require('../../assets/images/cat-internships.png'),
    targetScreen: 'events',
  },
  {
    key: 'mock-interviews',
    title: 'Ace Your Next\nMock Interview',
    subtitle: '1-on-1 peer & mentor practice',
    cta: 'BOOK SLOT',
    colors: ['#064E3B', '#0F766E'],
    subColor: '#A7F3D0',
    glowColor: 'rgba(52, 211, 153, 0.22)',
    image: require('../../assets/images/cat-interviews.png'),
    targetScreen: 'events',
  },
  {
    key: 'free-bootcamps',
    title: 'Free AI & Coding\nBootcamps',
    subtitle: 'Zero fee · Free certificates',
    cta: 'EXPLORE NOW',
    colors: ['#1E1B4B', '#312E81'],
    subColor: '#C7D2FE',
    glowColor: 'rgba(129, 140, 248, 0.24)',
    image: require('../../assets/images/cat-courses.png'),
    eventId: 1,
  },
];

interface PromoBannerSliderProps {
  hPad: number;
  contentWidth: number;
  onNavigate: (screen: ScreenName) => void;
  onOpenEvent: (eventId: number) => void;
}

export function PromoBannerSlider({
  hPad,
  contentWidth,
  onNavigate,
  onOpenEvent,
}: PromoBannerSliderProps) {
  const cardWidth = Math.min(340, Math.max(250, Math.round(contentWidth - hPad * 2 - 22)));
  const compactCard = contentWidth < 365;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={cardWidth + 12}
      decelerationRate="fast"
      contentContainerStyle={[
        styles.row,
        { paddingHorizontal: hPad },
      ]}
    >
      {PROMO_SLIDES.map((slide) => (
        <AnimatedPressable
          key={slide.key}
          style={[styles.cardOuter, { width: cardWidth }]}
          onPress={() => {
            if (slide.eventId !== undefined) {
              onOpenEvent(slide.eventId);
            } else if (slide.targetScreen) {
              onNavigate(slide.targetScreen);
            }
          }}
          accessibilityRole="button"
          accessibilityLabel={slide.title.replace('\n', ' ')}
        >
          <LinearGradient
            colors={slide.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardBg}
          >
            <View style={styles.leftCol}>
              <Text
                style={[styles.title, compactCard && { fontSize: 17.5, lineHeight: 21 }]}
                numberOfLines={2}
              >
                {slide.title}
              </Text>
              <Text
                style={[styles.subtitle, { color: slide.subColor }]}
                numberOfLines={1}
              >
                {slide.subtitle}
              </Text>
              <View style={styles.ctaPill}>
                <Text style={[styles.ctaText, { color: slide.colors[0] }]}>
                  {slide.cta}
                </Text>
              </View>
            </View>

            <View style={[styles.rightArt, compactCard && { width: 92 }]}>
              <View
                style={[styles.artGlow, { backgroundColor: slide.glowColor }]}
              />
              <View style={styles.sparkTickOne} />
              <View style={styles.sparkTickTwo} />
              <Image
                source={slide.image}
                fadeDuration={0}
                resizeMode="contain"
                style={[styles.artImg, compactCard && { width: 78, height: 78 }]}
              />
            </View>
          </LinearGradient>
        </AnimatedPressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 12,
    paddingVertical: 4,
  },
  cardOuter: {
    height: 148,
    borderRadius: 18,
    overflow: 'hidden',
    ...Shadows.card,
  },
  cardBg: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 10,
  },
  leftCol: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    marginTop: 4,
  },
  ctaPill: {
    alignSelf: 'flex-start',
    marginTop: 12,
    height: 30,
    paddingHorizontal: 15,
    borderRadius: 15,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayExtraBold,
    letterSpacing: 0.3,
  },
  rightArt: {
    width: 108,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  artGlow: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  sparkTickOne: {
    position: 'absolute',
    top: 22,
    left: 6,
    width: 10,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.82)',
    transform: [{ rotate: '50deg' }],
  },
  sparkTickTwo: {
    position: 'absolute',
    top: 32,
    left: 0,
    width: 12,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.6)',
    transform: [{ rotate: '12deg' }],
  },
  artImg: {
    width: 90,
    height: 90,
  },
});
