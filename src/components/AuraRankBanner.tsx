import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';

interface AuraRankBannerProps {
  rank?: number;
  aura?: string;
  delta?: string;
  onOpenLeaderboard: () => void;
  onSelectTip?: (key: TipKey) => void;
}

export type TipKey = 'rank' | 'connect' | 'refer';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

const BANNER_PILLS: {
  key: TipKey;
  label: string;
  caption: string;
}[] = [
  {
    key: 'rank',
    label: '#7 → Top 5',
    caption: '22 more Aura to unlock Top 5 campus badge',
  },
  {
    key: 'connect',
    label: 'Connect +5',
    caption: 'Grow your campus circle for +5 weekly Aura',
  },
  {
    key: 'refer',
    label: 'Refer +1',
    caption: 'Invite friends via Refer & Earn for +1 Aura each',
  },
];

/** Left cheerful crowned blue mascot echoing the Unstop reference left character. */
function AuraSparkMascot() {
  return (
    <Svg width={50} height={60} viewBox="0 0 64 76">
      {/* Golden crown spires */}
      <Rect x={14} y={6} width={11} height={11} rx={2.5} fill="#FACC15" />
      <Rect x={39} y={6} width={11} height={11} rx={2.5} fill="#FACC15" />
      {/* U-shaped body */}
      <Path
        d="M14 17 H25 V40 C25 44 39 44 39 40 V17 H50 V41 C50 53 42 60 32 60 C22 60 14 53 14 41 Z"
        fill="#2563EB"
        stroke="#93C5FD"
        strokeWidth={1.6}
      />
      {/* Left & right thumbs-up hands */}
      <Circle cx={10} cy={38} r={5} fill="#FFFFFF" />
      <Rect x={8.5} y={31} width={3.5} height={7} rx={1.7} fill="#FFFFFF" />
      <Circle cx={54} cy={38} r={5} fill="#FFFFFF" />
      <Rect x={52} y={31} width={3.5} height={7} rx={1.7} fill="#FFFFFF" />
      {/* Eyes */}
      <Circle cx={26} cy={38} r={4.4} fill="#FFFFFF" />
      <Circle cx={38} cy={38} r={4.4} fill="#FFFFFF" />
      <Circle cx={27} cy={38} r={2.2} fill="#111827" />
      <Circle cx={37} cy={38} r={2.2} fill="#111827" />
      {/* Smile */}
      <Path
        d="M27 47 Q32 52 37 47"
        stroke="#FFFFFF"
        strokeWidth={2.3}
        fill="none"
        strokeLinecap="round"
      />
      {/* Shoes */}
      <Rect x={20} y={61} width={10} height={6} rx={3} fill="#FACC15" />
      <Rect x={34} y={61} width={10} height={6} rx={3} fill="#FACC15" />
    </Svg>
  );
}

/** Right chill golden buddy with shades & laptop echoing the Unstop reference right character. */
function AuraBuddyMascot() {
  return (
    <Svg width={52} height={60} viewBox="0 0 66 76">
      {/* Dark beanbag */}
      <Ellipse cx={34} cy={62} rx={22} ry={11} fill="#3F3F46" />
      {/* Golden capsule character */}
      <Rect
        x={20}
        y={14}
        width={26}
        height={42}
        rx={13}
        fill="#FACC15"
        stroke="#FEF08A"
        strokeWidth={1.5}
      />
      {/* Shades */}
      <Path d="M18 22 L31 25 L28 32 L21 30 Z" fill="#18181B" />
      <Path d="M48 22 L35 25 L38 32 L45 30 Z" fill="#18181B" />
      <Rect x={29} y={25} width={8} height={2.5} fill="#18181B" />
      {/* Smile */}
      <Path
        d="M28 36 Q33 40 38 36"
        stroke="#18181B"
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
      />
      {/* Mini laptop */}
      <Path d="M12 43 H33 L30 53 H10 Z" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth={1.2} />
      {/* Sneakers */}
      <Rect x={19} y={64} width={11} height={6} rx={3} fill="#1D4ED8" />
      <Rect x={36} y={64} width={11} height={6} rx={3} fill="#1D4ED8" />
    </Svg>
  );
}

export function AuraRankBanner({
  rank = 7,
  aura = '128',
  delta = 'up 2 this week',
  onOpenLeaderboard,
  onSelectTip,
}: AuraRankBannerProps) {
  const [activeTip, setActiveTip] = useState<TipKey>('rank');
  const bobLeft = useRef(new Animated.Value(0)).current;
  const bobRight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loopLeft = Animated.loop(
      Animated.sequence([
        Animated.timing(bobLeft, {
          toValue: -4,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(bobLeft, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );
    const loopRight = Animated.loop(
      Animated.sequence([
        Animated.timing(bobRight, {
          toValue: 3.5,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(bobRight, {
          toValue: 0,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    loopLeft.start();
    loopRight.start();
    return () => {
      loopLeft.stop();
      loopRight.stop();
    };
  }, [bobLeft, bobRight]);

  const activeCaption =
    BANNER_PILLS.find((p) => p.key === activeTip)?.caption ??
    'Help a classmate to climb';

  return (
    <LinearGradient
      colors={['#2B1478', '#4420A6', '#5F25CE']}
      start={{ x: 0, y: 0.2 }}
      end={{ x: 1, y: 0.85 }}
      style={styles.banner}
    >
      {/* Concentric circular pattern matching reference banner */}
      <View style={styles.bgSvgWrap} pointerEvents="none">
        <Svg width="100%" height="100%" viewBox="0 0 360 144">
          <Circle
            cx={180}
            cy={72}
            r={44}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={1.2}
            fill="none"
          />
          <Circle
            cx={180}
            cy={72}
            r={78}
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={1.2}
            fill="none"
          />
          <Circle
            cx={180}
            cy={72}
            r={116}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1.2}
            fill="none"
          />
          <Circle cx={74} cy={22} r={2} fill="#FACC15" opacity={0.75} />
          <Circle cx={286} cy={26} r={2} fill="#E9D5FF" opacity={0.75} />
        </Svg>
      </View>

      {/* Left Animated Mascot */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.leftMascot,
          { transform: [{ translateY: bobLeft }] },
        ]}
      >
        <AuraSparkMascot />
      </Animated.View>

      {/* Right Animated Mascot */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.rightMascot,
          { transform: [{ translateY: bobRight }] },
        ]}
      >
        <AuraBuddyMascot />
      </Animated.View>

      {/* Center Stage */}
      <View style={styles.center}>
        <View style={styles.headlineWrap}>
          <Text style={styles.headline}>
            #{rank} · {aura} Aura{' '}
          </Text>
          <View style={styles.highlightWrap}>
            <Text style={styles.headlineGold}>{delta}</Text>
            <Svg
              width="108"
              height="24"
              viewBox="0 0 108 24"
              style={styles.swooshLoop}
              pointerEvents="none"
            >
              <Ellipse
                cx={54}
                cy={12}
                rx={51}
                ry={9.5}
                transform="rotate(-4 54 12)"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth={1}
                fill="none"
              />
            </Svg>
          </View>
        </View>

        {/* Interactive Frosted Pills Row */}
        <View style={styles.pillsRow}>
          {BANNER_PILLS.map((pill) => {
            const active = activeTip === pill.key;
            return (
              <Pressable
                key={pill.key}
                onPress={() => {
                  setActiveTip(pill.key);
                  onSelectTip?.(pill.key);
                }}
                style={({ pressed }) => [
                  styles.frostedPill,
                  active && styles.frostedPillActive,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                  pressed && { opacity: 0.85 },
                ]}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    styles.frostedPillText,
                    active && styles.frostedPillTextActive,
                  ]}
                >
                  {pill.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.caption} numberOfLines={1}>
          {activeCaption}
        </Text>

        <Pressable
          onPress={onOpenLeaderboard}
          style={({ pressed }) => [
            styles.ctaBtn,
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            pressed && { transform: [{ scale: 0.96 }], opacity: 0.92 },
          ]}
        >
          <Ionicons name="trophy" size={12} color="#1E1B4B" />
          <Text style={styles.ctaText}>Leaderboard</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    paddingVertical: 13,
    paddingHorizontal: 14,
    ...Shadows.card,
  },
  bgSvgWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  leftMascot: {
    position: 'absolute',
    left: 2,
    bottom: -4,
  },
  rightMascot: {
    position: 'absolute',
    right: 2,
    bottom: -4,
  },
  center: {
    alignItems: 'center',
    paddingHorizontal: 32,
    zIndex: 2,
  },
  headlineWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headline: {
    fontSize: 14.5,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
    letterSpacing: -0.2,
  },
  highlightWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  headlineGold: {
    fontSize: 14,
    fontFamily: Fonts.displayExtraBold,
    color: '#FACC15',
  },
  swooshLoop: {
    position: 'absolute',
    top: -3,
    left: -5,
    right: -5,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'center',
    gap: 5,
    marginTop: 7,
  },
  frostedPill: {
    paddingHorizontal: 7.5,
    height: 22,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.34)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  frostedPillActive: {
    backgroundColor: Colors.white,
    borderColor: Colors.white,
  },
  frostedPillText: {
    fontSize: 9.5,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.white,
  },
  frostedPillTextActive: {
    color: '#3B198C',
    fontFamily: Fonts.displayBold,
  },
  caption: {
    marginTop: 6,
    fontSize: 10.5,
    fontFamily: Fonts.bodyMedium,
    color: '#EDE9FE',
    textAlign: 'center',
  },
  ctaBtn: {
    marginTop: 8,
    height: 28,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: '#FACC15',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    ...Shadows.pill,
  },
  ctaText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayExtraBold,
    color: '#1E1B4B',
  },
});
