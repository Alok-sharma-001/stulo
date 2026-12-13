import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StuloWordmark } from '../components/StuloWordmark';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

const ORBIT_DOTS = [
  { top: '6%', left: '40%', size: 8, opacity: 0.78 },
  { top: '18%', right: '11%', size: 8, opacity: 0.72 },
  { top: '44%', left: '0%', size: 8, opacity: 0.72 },
  { top: '57%', right: '-1%', size: 8, opacity: 0.78 },
  { bottom: '15%', left: '12%', size: 8, opacity: 0.75 },
  { bottom: '6%', right: '34%', size: 8, opacity: 0.72 },
] as const;

export function WelcomeScreen({ onGetStarted, onLogin }: WelcomeScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [legalDoc, setLegalDoc] = useState<'terms' | 'privacy' | null>(null);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2800,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 2800,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const orbScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.985, 1.03],
  });

  return (
    <LinearGradient
      colors={['#12072E', '#190B3D', '#24105B']}
      locations={[0, 0.55, 1]}
      style={[
        styles.container,
        {
          paddingTop: insets.top + 16,
          paddingBottom: Math.max(insets.bottom, 24),
          paddingHorizontal: hPad,
        },
      ]}
    >
      {/* Ambient Lower Vignette Glow */}
      <View style={styles.bottomAuraGlow} pointerEvents="none" />

      {/* Center Orb + Stulo Script Wordmark */}
      <View style={styles.centerZone}>
        <Animated.View
          style={[styles.outerOrb, { transform: [{ scale: orbScale }] }]}
        >
          <View style={styles.innerOrbGlow} />
          {ORBIT_DOTS.map((dot, idx) => (
            <View
              key={idx}
              style={[
                styles.orbitDot,
                {
                  top: 'top' in dot ? dot.top : undefined,
                  bottom: 'bottom' in dot ? dot.bottom : undefined,
                  left: 'left' in dot ? dot.left : undefined,
                  right: 'right' in dot ? dot.right : undefined,
                  width: dot.size,
                  height: dot.size,
                  borderRadius: dot.size / 2,
                  opacity: dot.opacity,
                },
              ]}
            />
          ))}
          <StuloWordmark width={186} height={66} color={Colors.white} />
        </Animated.View>
      </View>

      {/* Bottom CTA + Log In + Legal Links */}
      <View style={styles.footerZone}>
        <Pressable
          onPress={onGetStarted}
          accessibilityRole="button"
          accessibilityLabel="Get Started"
          style={({ pressed }) => [
            styles.ctaOuter,
            pressed && { opacity: 0.92, transform: [{ scale: 0.985 }] },
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
          ]}
        >
          <LinearGradient
            colors={['#8B5CF6', '#7C3AED', '#6D28D9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGrad}
          >
            <Text style={styles.ctaText}>Get Started</Text>
          </LinearGradient>
        </Pressable>

        <Pressable
          onPress={onLogin}
          accessibilityRole="button"
          accessibilityLabel="Already have an account? Log in"
          style={({ pressed }) => [
            styles.loginRow,
            pressed && { opacity: 0.78 },
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
          ]}
        >
          <Text style={styles.loginPrompt}>Already have an account? </Text>
          <Text style={styles.loginLink}>Log in</Text>
        </Pressable>

        <View style={styles.legalWrap}>
          <Text style={styles.legalText}>
            By signing up,{'\n'}you agree to our{' '}
            <Text
              onPress={() => setLegalDoc('terms')}
              style={styles.legalLink}
            >
              Terms of Service
            </Text>{' '}
            and acknowledge{'\n'}you have read our{' '}
            <Text
              onPress={() => setLegalDoc('privacy')}
              style={styles.legalLink}
            >
              Privacy Policy
            </Text>
            .
          </Text>
        </View>
      </View>

      {/* Clean Terms / Privacy Modal */}
      <Modal
        visible={legalDoc !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setLegalDoc(null)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setLegalDoc(null)}
        >
          <Pressable
            style={styles.modalCard}
            onPress={(ev) => ev.stopPropagation()}
          >
            <View style={styles.modalHead}>
              <Text style={styles.modalTitle}>
                {legalDoc === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
              </Text>
              <Pressable
                onPress={() => setLegalDoc(null)}
                accessibilityLabel="Close dialog"
                style={styles.modalClose}
              >
                <Ionicons name="close" size={18} color="#3B198C" />
              </Pressable>
            </View>
            <Text style={styles.modalBody}>
              {legalDoc === 'terms'
                ? 'Welcome to Stulo. By creating an account you agree to engage respectfully with peers, share accurate campus event information, and follow your institution’s community guidelines.'
                : 'Stulo collects only the campus profile details you choose to share (such as your name, email, degree, and selected university) so classmates and event organizers can connect with you.'}
            </Text>
          </Pressable>
        </Pressable>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  bottomAuraGlow: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    bottom: -140,
    alignSelf: 'center',
    backgroundColor: 'rgba(91, 33, 182, 0.16)',
  },
  centerZone: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 24,
  },
  outerOrb: {
    width: 286,
    height: 286,
    borderRadius: 143,
    backgroundColor: 'rgba(124, 58, 237, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  innerOrbGlow: {
    position: 'absolute',
    width: 216,
    height: 216,
    borderRadius: 108,
    backgroundColor: 'rgba(139, 92, 246, 0.11)',
  },
  orbitDot: {
    position: 'absolute',
    backgroundColor: 'rgba(243, 244, 246, 0.85)',
  },
  footerZone: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 10,
  },
  ctaOuter: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    ...Shadows.promo,
  },
  ctaGrad: {
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 16.5,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
    letterSpacing: 0.2,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    paddingVertical: 6,
  },
  loginPrompt: {
    fontSize: 14.5,
    fontFamily: Fonts.bodyMedium,
    color: 'rgba(235, 230, 255, 0.82)',
  },
  loginLink: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  legalWrap: {
    marginTop: 16,
    paddingHorizontal: 12,
  },
  legalText: {
    fontSize: 12.5,
    lineHeight: 19,
    textAlign: 'center',
    fontFamily: Fonts.bodyRegular,
    color: 'rgba(203, 196, 230, 0.78)',
  },
  legalLink: {
    color: '#93C5FD',
    textDecorationLine: 'underline',
    fontFamily: Fonts.bodyMedium,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(12, 5, 32, 0.72)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5DFF7',
  },
  modalHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontFamily: Fonts.displayBold,
    color: '#131026',
  },
  modalClose: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#4B5563',
    fontFamily: Fonts.bodyRegular,
  },
});
