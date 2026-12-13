import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { Colors } from '../theme/colors';
import { Fonts } from '../theme/typography';

interface TechFestBannerProps {
  compact?: boolean;
  showReset?: boolean;
  onReset?: () => void;
}

const TECH_CHARS = ['T', 'E', 'C', 'H'] as const;
const BASH_CHARS = ['B', 'A', 'S', 'H'] as const;

const USE_NATIVE_DRIVER = Platform.OS !== 'web';
const CYCLE_MS = 6400;

const RAY_COUNT = 12;
const DOT_COLS = 22;
const DOT_ROWS = 2;

const SPARKS = [
  { text: '</>', x: -70, y: -34, rot: -40, color: '#22D3EE' },
  { text: '01', x: -38, y: -44, rot: 25, color: '#FACC15' },
  { text: '{ }', x: -8, y: -48, rot: -20, color: '#E879F9' },
  { text: '+', x: 26, y: -44, rot: 50, color: '#22D3EE' },
  { text: '10', x: 56, y: -40, rot: -30, color: '#FACC15' },
  { text: '</>', x: 84, y: -32, rot: 35, color: '#E879F9' },
] as const;

const STARBURST_POINTS =
  '26,0 31.7,9.4 41.6,4.2 40.6,15.6 51,18.2 42.6,26 51,33.8 40.6,36.4 41.6,47.8 31.7,42.6 26,52 20.3,42.6 10.4,47.8 11.4,36.4 1,33.8 9.4,26 1,18.2 11.4,15.6 10.4,4.2 20.3,9.4';

function RobotMascot({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Line x1={32} y1={6} x2={32} y2={14} stroke="#FFFFFF" strokeWidth={3} />
      <Circle cx={32} cy={6} r={4} fill="#FACC15" />
      <Rect
        x={8}
        y={14}
        width={48}
        height={38}
        rx={12}
        fill="#7C3AED"
        stroke="#FFFFFF"
        strokeWidth={3}
      />
      <Rect x={14} y={26} width={16} height={11} rx={4} fill="#0B0B0B" />
      <Rect x={34} y={26} width={16} height={11} rx={4} fill="#0B0B0B" />
      <Rect x={29} y={29} width={6} height={3} fill="#0B0B0B" />
      <Rect x={17} y={28} width={6} height={3} rx={1} fill="#E879F9" />
      <Rect x={37} y={28} width={6} height={3} rx={1} fill="#E879F9" />
      <Path
        d="M24 44 Q32 50 40 44"
        stroke="#FFFFFF"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ChipMascot({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <G stroke="#FACC15" strokeWidth={4} strokeLinecap="round">
        <Line x1={22} y1={6} x2={22} y2={14} />
        <Line x1={32} y1={6} x2={32} y2={14} />
        <Line x1={42} y1={6} x2={42} y2={14} />
        <Line x1={22} y1={50} x2={22} y2={58} />
        <Line x1={32} y1={50} x2={32} y2={58} />
        <Line x1={42} y1={50} x2={42} y2={58} />
        <Line x1={6} y1={22} x2={14} y2={22} />
        <Line x1={6} y1={32} x2={14} y2={32} />
        <Line x1={6} y1={42} x2={14} y2={42} />
        <Line x1={50} y1={22} x2={58} y2={22} />
        <Line x1={50} y1={32} x2={58} y2={32} />
        <Line x1={50} y1={42} x2={58} y2={42} />
      </G>
      <Rect
        x={14}
        y={14}
        width={36}
        height={36}
        rx={8}
        fill="#F59E0B"
        stroke="#FFFFFF"
        strokeWidth={3}
      />
      <Rect x={18} y={24} width={12} height={9} rx={3} fill="#0B0B0B" />
      <Rect x={34} y={24} width={12} height={9} rx={3} fill="#0B0B0B" />
      <Rect x={29} y={27} width={6} height={3} fill="#0B0B0B" />
      <Path
        d="M25 40 Q32 45 39 40"
        stroke="#FFFFFF"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function TechFestBanner({
  compact = false,
  showReset = false,
  onReset,
}: TechFestBannerProps) {
  const [stageWidth, setStageWidth] = useState(390);
  const wordSize = compact ? 26 : 32;
  const mascotSize = compact ? 34 : 42;
  const stageHeight = compact ? 114 : 132;
  const wordSlideDist = compact ? 140 : 170;
  const mascotSlideDist = compact ? 155 : 190;

  // Collision animated values (all useNativeDriver: true)
  const techX = useRef(new Animated.Value(-wordSlideDist)).current;
  const bashX = useRef(new Animated.Value(wordSlideDist)).current;
  const rbX = useRef(new Animated.Value(-mascotSlideDist)).current;
  const chX = useRef(new Animated.Value(mascotSlideDist)).current;
  const rbSpin = useRef(new Animated.Value(0)).current;
  const chSpin = useRef(new Animated.Value(0)).current;

  const shakeX = useRef(new Animated.Value(0)).current;
  const shakeY = useRef(new Animated.Value(0)).current;
  const flashOpacity = useRef(new Animated.Value(0)).current;

  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const burst = useRef(new Animated.Value(0)).current;
  const bamAnim = useRef(new Animated.Value(0)).current;

  const techHops = useRef(TECH_CHARS.map(() => new Animated.Value(0))).current;
  const bashHops = useRef(BASH_CHARS.map(() => new Animated.Value(0))).current;

  // Continuous ambient loops
  const rbBob = useRef(new Animated.Value(0)).current;
  const chBob = useRef(new Animated.Value(0)).current;
  const bashWigs = useRef(BASH_CHARS.map(() => new Animated.Value(0))).current;

  // Single progress value (0 -> 1 over CYCLE_MS) driving all 44 rainbow dots
  const dotCycle = useRef(new Animated.Value(0)).current;
  const animRunRef = useRef<Animated.CompositeAnimation | null>(null);
  const dotsLoopRef = useRef<Animated.CompositeAnimation | null>(null);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    if (nextWidth > 0) {
      setStageWidth((prev) => (Math.abs(prev - nextWidth) > 2 ? nextWidth : prev));
    }
  }, []);

  const runCollisionSequence = useCallback(() => {
    animRunRef.current?.stop();

    techX.setValue(-wordSlideDist);
    bashX.setValue(wordSlideDist);
    rbX.setValue(-mascotSlideDist);
    chX.setValue(mascotSlideDist);
    rbSpin.setValue(0);
    chSpin.setValue(0);
    shakeX.setValue(0);
    shakeY.setValue(0);
    flashOpacity.setValue(0);
    ring1.setValue(0);
    ring2.setValue(0);
    burst.setValue(0);
    bamAnim.setValue(0);
    techHops.forEach((v) => v.setValue(0));
    bashHops.forEach((v) => v.setValue(0));

    // Impact occurs at 500ms
    const techEntry = Animated.sequence([
      Animated.timing(techX, {
        toValue: 0,
        duration: 500,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(techX, {
        toValue: -7,
        duration: 85,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(techX, {
        toValue: 0,
        tension: 260,
        friction: 14,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]);

    const bashEntry = Animated.sequence([
      Animated.timing(bashX, {
        toValue: 0,
        duration: 500,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(bashX, {
        toValue: 7,
        duration: 85,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(bashX, {
        toValue: 0,
        tension: 260,
        friction: 14,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]);

    const mascotEntry = Animated.parallel([
      Animated.sequence([
        Animated.timing(rbX, {
          toValue: 0,
          duration: 520,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(rbX, {
          toValue: -10,
          duration: 80,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.spring(rbX, {
          toValue: 0,
          tension: 240,
          friction: 13,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]),
      Animated.timing(rbSpin, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.sequence([
        Animated.timing(chX, {
          toValue: 0,
          duration: 520,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(chX, {
          toValue: 10,
          duration: 80,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.spring(chX, {
          toValue: 0,
          tension: 240,
          friction: 13,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]),
      Animated.timing(chSpin, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]);

    const impactFx = Animated.sequence([
      Animated.delay(490),
      Animated.parallel([
        // Brief flash
        Animated.sequence([
          Animated.timing(flashOpacity, {
            toValue: 0.36,
            duration: 50,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.timing(flashOpacity, {
            toValue: 0,
            duration: 180,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ]),
        // Row shake
        Animated.sequence([
          Animated.timing(shakeX, { toValue: -5, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeX, { toValue: 5, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeX, { toValue: -3, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeX, { toValue: 3, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeX, { toValue: 0, duration: 40, useNativeDriver: USE_NATIVE_DRIVER }),
        ]),
        Animated.sequence([
          Animated.timing(shakeY, { toValue: 3, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeY, { toValue: -3, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeY, { toValue: 2, duration: 35, useNativeDriver: USE_NATIVE_DRIVER }),
          Animated.timing(shakeY, { toValue: 0, duration: 75, useNativeDriver: USE_NATIVE_DRIVER }),
        ]),
        // Twin shockwave rings
        Animated.timing(ring1, {
          toValue: 1,
          duration: 560,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.sequence([
          Animated.delay(70),
          Animated.timing(ring2, {
            toValue: 1,
            duration: 560,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ]),
        // Rays & code sparks
        Animated.timing(burst, {
          toValue: 1,
          duration: 850,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        // BAM! starburst pop
        Animated.timing(bamAnim, {
          toValue: 1,
          duration: 780,
          easing: Easing.out(Easing.quad),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        // Per-letter shockwave hop outwards from impact
        ...TECH_CHARS.map((_, idx) => {
          const outwardOrder = TECH_CHARS.length - 1 - idx;
          return Animated.sequence([
            Animated.delay(outwardOrder * 45),
            Animated.timing(techHops[idx], {
              toValue: -9,
              duration: 110,
              easing: Easing.out(Easing.quad),
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
            Animated.timing(techHops[idx], {
              toValue: 0,
              duration: 130,
              easing: Easing.inOut(Easing.quad),
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
          ]);
        }),
        ...BASH_CHARS.map((_, idx) =>
          Animated.sequence([
            Animated.delay(idx * 45),
            Animated.timing(bashHops[idx], {
              toValue: -9,
              duration: 110,
              easing: Easing.out(Easing.quad),
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
            Animated.timing(bashHops[idx], {
              toValue: 0,
              duration: 130,
              easing: Easing.inOut(Easing.quad),
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
          ])
        ),
      ]),
    ]);

    const run = Animated.parallel([techEntry, bashEntry, mascotEntry, impactFx]);
    animRunRef.current = run;
    run.start();
  }, [
    bamAnim,
    bashHops,
    bashX,
    burst,
    chSpin,
    chX,
    flashOpacity,
    mascotSlideDist,
    rbSpin,
    rbX,
    ring1,
    ring2,
    shakeX,
    shakeY,
    techHops,
    techX,
    wordSlideDist,
  ]);

  const startDotsLoop = useCallback(() => {
    dotsLoopRef.current?.stop();
    dotCycle.setValue(0);
    const loop = Animated.loop(
      Animated.timing(dotCycle, {
        toValue: 1,
        duration: CYCLE_MS,
        easing: Easing.linear,
        useNativeDriver: USE_NATIVE_DRIVER,
      })
    );
    dotsLoopRef.current = loop;
    loop.start();
  }, [dotCycle]);

  useEffect(() => {
    runCollisionSequence();
    startDotsLoop();
    const interval = setInterval(runCollisionSequence, CYCLE_MS);

    const bobLoop1 = Animated.loop(
      Animated.sequence([
        Animated.timing(rbBob, {
          toValue: -5,
          duration: 850,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(rbBob, {
          toValue: 0,
          duration: 850,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const bobLoop2 = Animated.loop(
      Animated.sequence([
        Animated.timing(chBob, {
          toValue: 5,
          duration: 850,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(chBob, {
          toValue: 0,
          duration: 850,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const wigLoops = bashWigs.map((val, idx) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(idx * 110),
          Animated.timing(val, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ])
      )
    );

    bobLoop1.start();
    bobLoop2.start();
    wigLoops.forEach((l) => l.start());

    return () => {
      clearInterval(interval);
      animRunRef.current?.stop();
      dotsLoopRef.current?.stop();
      bobLoop1.stop();
      bobLoop2.stop();
      wigLoops.forEach((l) => l.stop());
    };
  }, [bashWigs, chBob, rbBob, runCollisionSequence, startDotsLoop]);

  const handleReplayTap = useCallback(() => {
    runCollisionSequence();
    startDotsLoop();
  }, [runCollisionSequence, startDotsLoop]);

  const rbRotate = rbSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ['-540deg', '0deg'],
  });
  const chRotate = chSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ['540deg', '0deg'],
  });

  const ring1Scale = ring1.interpolate({ inputRange: [0, 1], outputRange: [0.1, 4] });
  const ring1Opacity = ring1.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 1, 0] });
  const ring2Scale = ring2.interpolate({ inputRange: [0, 1], outputRange: [0.1, 4] });
  const ring2Opacity = ring2.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 0.9, 0] });

  const bamScale = bamAnim.interpolate({
    inputRange: [0, 0.16, 0.35, 0.85, 1],
    outputRange: [0, 1.24, 1, 0.94, 0.7],
  });
  const bamOpacity = bamAnim.interpolate({
    inputRange: [0, 0.08, 0.72, 1],
    outputRange: [0, 1, 1, 0],
  });

  const rayOpacity = burst.interpolate({
    inputRange: [0, 0.12, 0.55, 1],
    outputRange: [0, 1, 0.7, 0],
  });

  const sparkOpacity = burst.interpolate({
    inputRange: [0, 0.12, 0.68, 1],
    outputRange: [0, 1, 0.85, 0],
  });

  const rays = useMemo(() => {
    const colors = ['#FFFFFF', '#FACC15', '#E879F9'];
    return Array.from({ length: RAY_COUNT }, (_, idx) => {
      const deg = idx * 30;
      const dist = idx % 2 === 0 ? 44 : 62;
      return {
        key: `ray-${idx}`,
        deg,
        dist,
        color: colors[idx % 3],
      };
    });
  }, []);

  const rainbowDots = useMemo(() => {
    const enterDist = Math.max(stageWidth + 40, 430);
    const items: Array<{
      key: string;
      size: number;
      top: number;
      left: number;
      color: string;
      tx: Animated.AnimatedInterpolation<number>;
      ty: Animated.AnimatedInterpolation<number>;
      opacity: Animated.AnimatedInterpolation<number>;
    }> = [];

    const dotAreaPad = 14;
    const usableW = Math.max(stageWidth - dotAreaPad * 2, 240);

    for (let c = 0; c < DOT_COLS; c++) {
      for (let r = 0; r < DOT_ROWS; r++) {
        const size = r === 0 ? 9 : 7;
        const top = (compact ? 9 : 13) + r * (compact ? 11 : 14) + Math.sin(c * 0.6) * 5;
        const left = dotAreaPad + (c / (DOT_COLS - 1)) * usableW - size / 2;
        const hue = Math.round((c / (DOT_COLS - 1)) * 300 + r * 12);
        const lightness = r === 0 ? 62 : 70;
        const color = `hsl(${hue}, 90%, ${lightness}%)`;

        // Tighter wave stagger so rainbow dots stay visible most of the cycle
        const d = c * 0.004 + r * 0.005;
        const tStart = 0.015 + d;
        const t1 = tStart + 0.045;
        const t2 = tStart + 0.09;
        const t3 = tStart + 0.135;
        const t4 = tStart + 0.18;
        const t5 = tStart + 0.225;
        const t6 = tStart + 0.27;
        const tHold = 0.64 + d;
        const t7 = tHold + 0.04;
        const t8 = tHold + 0.08;
        const t9 = tHold + 0.125;
        const t10 = tHold + 0.175;
        const t11 = tHold + 0.22;

        const inputRange = [
          0,
          tStart,
          t1,
          t2,
          t3,
          t4,
          t5,
          t6,
          tHold,
          t7,
          t8,
          t9,
          t10,
          t11,
          1,
        ];

        const tx = dotCycle.interpolate({
          inputRange,
          outputRange: [
            enterDist,
            enterDist,
            enterDist * 0.42,
            0,
            0,
            0,
            0,
            0,
            0,
            -enterDist * 0.22,
            -enterDist * 0.56,
            -enterDist * 0.9,
            -enterDist,
            -enterDist,
            -enterDist,
          ],
        });

        const ty = dotCycle.interpolate({
          inputRange,
          outputRange: [-9, -9, 9, -7, 6, -4, 3, 0, 0, -4, 7, -9, 8, -5, -9],
        });

        const opacity = dotCycle.interpolate({
          inputRange: [0, tStart, t1, tHold, t10, 1],
          outputRange: [0, 0.95, 1, 1, 0, 0],
        });

        items.push({
          key: `dot-${c}-${r}`,
          size,
          top,
          left,
          color,
          tx,
          ty,
          opacity,
        });
      }
    }

    return items;
  }, [compact, dotCycle, stageWidth]);

  return (
    <View style={[styles.outerStage, { height: stageHeight }]} onLayout={handleLayout}>
      {/* Flash layer */}
      <Animated.View
        pointerEvents="none"
        style={[styles.flashOverlay, { opacity: flashOpacity }]}
      />

      {/* Rainbow dots wave strip along bottom */}
      <View
        pointerEvents="none"
        style={[styles.dotsLayer, { height: compact ? 38 : 46 }]}
      >
        {rainbowDots.map((d) => (
          <Animated.View
            key={d.key}
            style={[
              styles.dot,
              {
                width: d.size,
                height: d.size,
                borderRadius: d.size / 2,
                top: d.top,
                left: d.left,
                backgroundColor: d.color,
                opacity: d.opacity,
                transform: [{ translateX: d.tx }, { translateY: d.ty }],
              },
            ]}
          />
        ))}
      </View>

      {/* Reset filter chip when a category is active */}
      {showReset && onReset ? (
        <Pressable
          onPress={onReset}
          accessibilityRole="button"
          accessibilityLabel="Reset category filter"
          style={({ pressed }) => [
            styles.resetBtn,
            pressed && { opacity: 0.75 },
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as any),
          ]}
        >
          <Ionicons name="refresh" size={11} color={Colors.hl} />
          <Text style={styles.resetText}>All</Text>
        </Pressable>
      ) : null}

      {/* Main Collision Stage (tap to replay) */}
      <Pressable
        onPress={handleReplayTap}
        accessibilityRole="button"
        accessibilityLabel="TECHBASH banner, tap to replay collision animation"
        style={[
          styles.pressArea,
          Platform.OS === 'web' && ({ outlineStyle: 'none' } as any),
        ]}
      >
        <Animated.View
          style={[
            styles.bannerRow,
            {
              gap: compact ? 6 : 8,
              transform: [{ translateX: shakeX }, { translateY: shakeY }],
            },
          ]}
        >
          {/* Left Mascot: Purple Robot */}
          <Animated.View
            style={{
              transform: [
                { translateX: rbX },
                { translateY: rbBob },
                { rotate: rbRotate },
              ],
            }}
          >
            <RobotMascot size={mascotSize} />
          </Animated.View>

          {/* Left Word: TECH */}
          <Animated.View
            style={[styles.wordGroup, { transform: [{ translateX: techX }] }]}
          >
            {TECH_CHARS.map((ch, idx) => (
              <Animated.Text
                key={`tech-${idx}`}
                style={[
                  styles.wordChar,
                  {
                    fontSize: wordSize,
                    lineHeight: wordSize + 4,
                    color: '#FFFFFF',
                    transform: [{ translateY: techHops[idx] }],
                  },
                ]}
              >
                {ch}
              </Animated.Text>
            ))}
          </Animated.View>

          {/* Center Collision Burst Anchor */}
          <View style={styles.burstAnchor} pointerEvents="none">
            <Animated.View
              style={[
                styles.ring,
                {
                  borderColor: '#FFFFFF',
                  opacity: ring1Opacity,
                  transform: [{ scale: ring1Scale }],
                },
              ]}
            />
            <Animated.View
              style={[
                styles.ring,
                {
                  borderColor: '#E879F9',
                  opacity: ring2Opacity,
                  transform: [{ scale: ring2Scale }],
                },
              ]}
            />

            {/* 12 Radial Streak Rays */}
            {rays.map((ray) => {
              const rayTranslate = burst.interpolate({
                inputRange: [0, 1],
                outputRange: [-8, -ray.dist],
              });
              const rayScaleY = burst.interpolate({
                inputRange: [0, 0.25, 1],
                outputRange: [0.4, 1.25, 0.5],
              });
              return (
                <Animated.View
                  key={ray.key}
                  style={[
                    styles.ray,
                    {
                      backgroundColor: ray.color,
                      opacity: rayOpacity,
                      transform: [
                        { rotate: `${ray.deg}deg` },
                        { translateY: rayTranslate },
                        { scaleY: rayScaleY },
                      ],
                    },
                  ]}
                />
              );
            })}

            {/* 6 Floating Code Sparks */}
            {SPARKS.map((sp, idx) => {
              const tx = burst.interpolate({
                inputRange: [0, 1],
                outputRange: [0, sp.x],
              });
              const ty = burst.interpolate({
                inputRange: [0, 1],
                outputRange: [0, sp.y],
              });
              return (
                <Animated.Text
                  key={`spark-${idx}`}
                  style={[
                    styles.sparkText,
                    {
                      color: sp.color,
                      opacity: sparkOpacity,
                      transform: [
                        { translateX: tx },
                        { translateY: ty },
                        { rotate: `${sp.rot}deg` },
                      ],
                    },
                  ]}
                >
                  {sp.text}
                </Animated.Text>
              );
            })}

            {/* Yellow BAM! Starburst Badge */}
            <Animated.View
              style={[
                styles.bamBadge,
                {
                  opacity: bamOpacity,
                  transform: [{ scale: bamScale }],
                },
              ]}
            >
              <Svg width={52} height={52} viewBox="0 0 52 52">
                <Polygon points={STARBURST_POINTS} fill="#FACC15" />
                <SvgText
                  x={26}
                  y={30}
                  textAnchor="middle"
                  fill="#0B0B0B"
                  fontFamily={Fonts.banner}
                  fontSize={12}
                >
                  BAM!
                </SvgText>
              </Svg>
            </Animated.View>
          </View>

          {/* Right Word: BASH */}
          <Animated.View
            style={[styles.wordGroup, { transform: [{ translateX: bashX }] }]}
          >
            {BASH_CHARS.map((ch, idx) => {
              const wigRot = bashWigs[idx].interpolate({
                inputRange: [0, 1],
                outputRange: ['-3deg', '3deg'],
              });
              const wigY = bashWigs[idx].interpolate({
                inputRange: [0, 1],
                outputRange: [0, -3],
              });
              return (
                <Animated.Text
                  key={`bash-${idx}`}
                  style={[
                    styles.wordChar,
                    {
                      fontSize: wordSize,
                      lineHeight: wordSize + 4,
                      color: '#E879F9',
                      transform: [
                        { translateY: Animated.add(bashHops[idx], wigY) },
                        { rotate: wigRot },
                      ],
                    },
                  ]}
                >
                  {ch}
                </Animated.Text>
              );
            })}
          </Animated.View>

          {/* Right Mascot: Gold Chip */}
          <Animated.View
            style={{
              transform: [
                { translateX: chX },
                { translateY: chBob },
                { rotate: chRotate },
              ],
            }}
          >
            <ChipMascot size={mascotSize} />
          </Animated.View>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  outerStage: {
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  flashOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  dotsLayer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  dot: {
    position: 'absolute',
  },
  pressArea: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 14,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wordChar: {
    fontFamily: Fonts.banner,
    letterSpacing: 0.4,
    textShadowColor: 'rgba(11, 11, 11, 0.45)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  burstAnchor: {
    width: 0,
    height: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  ring: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 3,
  },
  ray: {
    position: 'absolute',
    width: 3,
    height: 12,
    borderRadius: 2,
  },
  sparkText: {
    position: 'absolute',
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    width: 32,
    textAlign: 'center',
  },
  bamBadge: {
    position: 'absolute',
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  resetText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 11,
    color: Colors.hl,
  },
});
