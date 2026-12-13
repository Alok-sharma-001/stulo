import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';

interface ForgotPasswordScreenProps {
  onBackToLogin: () => void;
  onResetSuccess: () => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';

export function ForgotPasswordScreen({
  onBackToLogin,
  onResetSuccess,
  onToast,
}: ForgotPasswordScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [step, setStep] = useState<'email' | 'verify'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSendCode = () => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg(null);
    setStep('verify');
    onToast(`Reset code sent to ${trimmed}`);
  };

  const handleResetPassword = () => {
    if (code.trim().length < 4) {
      setErrorMsg('Please enter the reset code sent to your email.');
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }
    setErrorMsg(null);
    onResetSuccess();
  };

  return (
    <KeyboardAvoidingView
      style={styles.outer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, 14),
            paddingBottom: Math.max(insets.bottom, 28),
            paddingHorizontal: hPad,
          },
        ]}
      >
        {/* Top Back Arrow Circle */}
        <View style={styles.topRow}>
          <Pressable
            onPress={() => {
              if (step === 'verify') {
                setStep('email');
                setErrorMsg(null);
              } else {
                onBackToLogin();
              }
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel="Back to login"
            style={({ pressed }) => [
              styles.backCircle,
              pressed && { opacity: 0.78 },
              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            ]}
          >
            <Ionicons name="arrow-back" size={20} color={DARK_INK} />
          </Pressable>
        </View>

        {/* Centered Lock Icon + Title + Form */}
        <View style={styles.centerBlock}>
          <LinearGradient
            colors={['#24105B', '#4532A9', '#6E23CE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.lockSquare}
          >
            <Ionicons
              name={step === 'email' ? 'lock-closed-outline' : 'mail-open-outline'}
              size={30}
              color={Colors.white}
            />
          </LinearGradient>

          <Text style={styles.title}>
            {step === 'email' ? 'Forgot Password?' : 'Check Your Email'}
          </Text>
          <Text style={styles.subtitle}>
            {step === 'email'
              ? "Enter your email address and we'll send you a code to reset your password."
              : `Enter the reset code we sent to ${email.trim()} along with your new password.`}
          </Text>

          <View style={styles.formSection}>
            {errorMsg ? (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle-outline" size={16} color="#DC2626" />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            ) : null}

            {step === 'email' ? (
              <>
                <Text style={styles.fieldLabel}>Email</Text>
                <TextInput
                  style={[
                    styles.inputBox,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                  placeholder="your@email.com"
                  placeholderTextColor={Colors.greyLight}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={(txt) => {
                    setEmail(txt);
                    if (errorMsg) setErrorMsg(null);
                  }}
                />

                <Pressable
                  onPress={handleSendCode}
                  accessibilityRole="button"
                  accessibilityLabel="Send Reset Code"
                  style={({ pressed }) => [
                    styles.ctaOuter,
                    pressed && { opacity: 0.92, transform: [{ scale: 0.985 }] },
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <LinearGradient
                    colors={['#7C3AED', '#5B21B6', '#4532A9']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.ctaGrad}
                  >
                    <Text style={styles.ctaText}>Send Reset Code</Text>
                  </LinearGradient>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={styles.fieldLabel}>Verification Code</Text>
                <TextInput
                  style={[
                    styles.inputBox,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                  placeholder="Enter 6-digit code"
                  placeholderTextColor={Colors.greyLight}
                  keyboardType="number-pad"
                  maxLength={6}
                  value={code}
                  onChangeText={(txt) => {
                    setCode(txt);
                    if (errorMsg) setErrorMsg(null);
                  }}
                />

                <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
                  New Password
                </Text>
                <View style={styles.passwordWrap}>
                  <TextInput
                    style={[
                      styles.passwordInput,
                      Platform.OS === 'web' &&
                        ({ outlineStyle: 'none' } as ViewStyle),
                    ]}
                    placeholder="At least 6 characters"
                    placeholderTextColor={Colors.greyLight}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    value={newPassword}
                    onChangeText={(txt) => {
                      setNewPassword(txt);
                      if (errorMsg) setErrorMsg(null);
                    }}
                  />
                  <Pressable
                    onPress={() => setShowPassword((prev) => !prev)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    accessibilityLabel={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    style={styles.eyeBtn}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={Colors.grey}
                    />
                  </Pressable>
                </View>

                <Pressable
                  onPress={handleResetPassword}
                  accessibilityRole="button"
                  accessibilityLabel="Reset Password"
                  style={({ pressed }) => [
                    styles.ctaOuter,
                    pressed && { opacity: 0.92, transform: [{ scale: 0.985 }] },
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <LinearGradient
                    colors={['#7C3AED', '#5B21B6', '#4532A9']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.ctaGrad}
                  >
                    <Text style={styles.ctaText}>Reset Password</Text>
                  </LinearGradient>
                </Pressable>

                <Pressable
                  onPress={() => onToast(`Verification code re-sent to ${email.trim()}`)}
                  style={styles.resendRow}
                >
                  <Text style={styles.resendText}>Resend code</Text>
                </Pressable>
              </>
            )}

            <Pressable
              onPress={onBackToLogin}
              accessibilityRole="button"
              accessibilityLabel="Back to login"
              style={({ pressed }) => [
                styles.backLoginRow,
                pressed && { opacity: 0.72 },
                Platform.OS === 'web' &&
                  ({ outlineStyle: 'none' } as ViewStyle),
              ]}
            >
              <Ionicons name="arrow-back" size={14} color={Colors.grey} />
              <Text style={styles.backLoginText}>Back to login</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: Colors.bgSoft,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.bgSoft,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5DFF7',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  centerBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 36,
  },
  lockSquare: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
  title: {
    marginTop: 22,
    fontSize: 27,
    lineHeight: 33,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    maxWidth: 312,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.bodyRegular,
    color: '#4B5563',
    textAlign: 'center',
  },
  formSection: {
    width: '100%',
    marginTop: 28,
  },
  errorBanner: {
    marginBottom: 14,
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#B91C1C',
  },
  fieldLabel: {
    fontSize: 13.5,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
    marginBottom: 7,
  },
  inputBox: {
    height: 50,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    paddingHorizontal: 14,
    fontSize: 14.5,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
  },
  passwordWrap: {
    height: 50,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 10,
  },
  passwordInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 14.5,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
    paddingVertical: 0,
  },
  eyeBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaOuter: {
    marginTop: 18,
    borderRadius: 14,
    overflow: 'hidden',
    ...Shadows.card,
  },
  ctaGrad: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  resendRow: {
    marginTop: 14,
    alignSelf: 'center',
    paddingVertical: 4,
  },
  resendText: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  backLoginRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  backLoginText: {
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
});
