import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';

interface AnimatedPressableProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
  children: React.ReactNode;
}

export function AnimatedPressable({
  style,
  scaleTo = 0.96,
  children,
  onPressIn,
  onPressOut,
  ...rest
}: AnimatedPressableProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handleIn = (e: Parameters<NonNullable<PressableProps['onPressIn']>>[0]) => {
    Animated.spring(scale, {
      toValue: scaleTo,
      speed: 45,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
    onPressIn?.(e);
  };

  const handleOut = (e: Parameters<NonNullable<PressableProps['onPressOut']>>[0]) => {
    Animated.spring(scale, {
      toValue: 1,
      speed: 32,
      bounciness: 8,
      useNativeDriver: true,
    }).start();
    onPressOut?.(e);
  };

  return (
    <Pressable
      onPressIn={handleIn}
      onPressOut={handleOut}
      style={({ pressed }) => [
        Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
        pressed && { opacity: 0.92 },
      ]}
      {...rest}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}

interface FadeInViewProps {
  delay?: number;
  distance?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export function FadeInView({
  delay = 0,
  distance = 12,
  duration = 260,
  style,
  children,
}: FadeInViewProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(distance)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay, duration, opacity, translateY]);

  return (
    <Animated.View
      style={[style, { opacity, transform: [{ translateY }] }]}
    >
      {children}
    </Animated.View>
  );
}

interface PulseDotProps {
  color?: string;
  size?: number;
}

export function PulseDot({ color = '#EF4444', size = 8 }: PulseDotProps) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
      }}
    />
  );
}

interface BrandButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'done';
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  height?: number;
}

export function BrandButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  textStyle,
  height = 42,
}: BrandButtonProps) {
  const radius = height / 2;

  if (variant === 'secondary') {
    return (
      <AnimatedPressable
        onPress={onPress}
        style={[
          styles.secondaryBtn,
          { height, borderRadius: radius },
          style,
        ]}
      >
        {icon}
        <Text style={[styles.secondaryText, textStyle]}>{label}</Text>
      </AnimatedPressable>
    );
  }

  if (variant === 'done') {
    return (
      <AnimatedPressable
        onPress={onPress}
        style={[
          styles.doneBtn,
          { height, borderRadius: radius },
          style,
        ]}
      >
        {icon}
        <Text style={[styles.doneText, textStyle]}>{label}</Text>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      style={[styles.primaryShadow, { borderRadius: radius }, style]}
    >
      <LinearGradient
        colors={[Colors.heroBottom, Colors.pur]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.primaryGrad,
          { height, borderRadius: radius },
        ]}
      >
        {icon}
        <Text style={[styles.primaryText, textStyle]}>{label}</Text>
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  primaryShadow: {
    ...Shadows.card,
  },
  primaryGrad: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(176,151,208,0.45)',
  },
  primaryText: {
    color: Colors.white,
    fontSize: 14,
    fontFamily: Fonts.bodyBold,
  },
  secondaryBtn: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.lav,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 1,
  },
  secondaryText: {
    color: Colors.ind,
    fontSize: 14,
    fontFamily: Fonts.bodySemiBold,
  },
  doneBtn: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.lg,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  doneText: {
    color: Colors.okText,
    fontSize: 15,
    fontFamily: Fonts.bodyBold,
  },
});
