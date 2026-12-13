import React, { useEffect, useState } from 'react';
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
import { GoogleMark, StuloWordmark } from '../components/StuloWordmark';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';

export type AuthMode = 'signup' | 'login';

interface AuthScreenProps {
  initialMode: AuthMode;
  onBack: () => void;
  onForgotPassword?: () => void;
  onSuccess: (payload?: { name?: string; email?: string; method: 'google' | 'email' }) => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function AuthScreen({
  initialMode,
  onBack,
  onForgotPassword,
  onSuccess,
  onToast,
}: AuthScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setErrorMsg(null);
  }, [initialMode]);

  const hasMinLen = password.length >= 6;
  const hasNumber = /\d/.test(password);
  const noRepeats = password.length > 0 && !/(.)\1\1/.test(password);
  const passwordValid = hasMinLen && hasNumber && noRepeats;

  const handleSubmit = () => {
    if (mode === 'signup') {
      if (!fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      if (!passwordValid) {
        setErrorMsg('Please satisfy all password requirements below.');
        return;
      }
      setErrorMsg(null);
      onSuccess({
        name: fullName.trim(),
        email: email.trim(),
        method: 'email',
      });
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter your account email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    setErrorMsg(null);
    onSuccess({
      email: email.trim(),
      method: 'email',
    });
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
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: Math.max(insets.bottom, 28),
        }}
      >
        {/* Deep Indigo Stulo Header */}
        <LinearGradient
          colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
          locations={[0, 0.5, 1]}
          style={[
            styles.heroHeader,
            {
              paddingTop: Math.max(insets.top, 14),
              paddingHorizontal: hPad,
            },
          ]}
        >
          <View style={styles.navRow}>
            <Pressable
              onPress={onBack}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Back to Welcome"
              style={({ pressed }) => [
                styles.backBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.78 },
              ]}
            >
              <Ionicons name="arrow-back" size={20} color={Colors.white} />
            </Pressable>

            <StuloWordmark width={116} height={40} color={Colors.white} />

            <View style={styles.navSpacer} />
          </View>

          <Text style={styles.heroTitle}>
            {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
          </Text>
          <Text style={styles.heroSub}>
            {mode === 'signup'
              ? 'Join the Stulo community'
              : 'Log in to your Stulo community account'}
          </Text>
        </LinearGradient>

        {/* Clean White/Lavender Form Body */}
        <View style={[styles.formBody, { paddingHorizontal: hPad }]}>
          {/* Continue with Google Card */}
          <Pressable
            onPress={() => {
              onToast('Signed in with Google');
              onSuccess({ method: 'google' });
            }}
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            style={({ pressed }) => [
              styles.googleBtn,
              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              pressed && { opacity: 0.88 },
            ]}
          >
            <GoogleMark size={20} />
            <Text style={styles.googleBtnText}>Continue with Google</Text>
          </Pressable>

          {/* OR Divider */}
          <View style={styles.orRow}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.orLine} />
          </View>

          {errorMsg ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle-outline" size={16} color="#DC2626" />
              <Text style={styles.errorBannerText}>{errorMsg}</Text>
            </View>
          ) : null}

          {/* Form Fields */}
          <View style={styles.fieldsStack}>
            {mode === 'signup' ? (
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Full Name *</Text>
                <TextInput
                  style={[
                    styles.inputBox,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                  placeholder="John Doe"
                  placeholderTextColor={Colors.greyLight}
                  value={fullName}
                  onChangeText={(txt) => {
                    setFullName(txt);
                    if (errorMsg) setErrorMsg(null);
                  }}
                />
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Email *</Text>
              <TextInput
                style={[
                  styles.inputBox,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                placeholder="your.email@example.com"
                placeholderTextColor={Colors.greyLight}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={(txt) => {
                  setEmail(txt);
                  if (errorMsg) setErrorMsg(null);
                }}
              />
            </View>

            {mode === 'signup' ? (
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Phone (Optional)</Text>
                <TextInput
                  style={[
                    styles.inputBox,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                  placeholder="9876543210"
                  placeholderTextColor={Colors.greyLight}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Password *</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  style={[
                    styles.passwordInput,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                  placeholder={
                    mode === 'signup'
                      ? 'Create strong password'
                      : 'Enter your password'
                  }
                  placeholderTextColor={Colors.greyLight}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  value={password}
                  onChangeText={(txt) => {
                    setPassword(txt);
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
            </View>

            {mode === 'signup' ? (
              <View style={styles.rulesList}>
                {[
                  { label: 'Minimum 6 characters', ok: hasMinLen },
                  { label: 'Must contain at least one number', ok: hasNumber },
                  {
                    label: 'No repeated characters (e.g., aaa, 111)',
                    ok: noRepeats,
                  },
                ].map((rule) => (
                  <View key={rule.label} style={styles.ruleRow}>
                    <Text
                      style={[
                        styles.ruleDot,
                        rule.ok && { color: Colors.okText },
                      ]}
                    >
                      {rule.ok ? '✓' : '•'}
                    </Text>
                    <Text
                      style={[
                        styles.ruleText,
                        rule.ok && { color: Colors.okText },
                      ]}
                    >
                      {rule.label}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.forgotRow}>
                <Pressable
                  onPress={onForgotPassword}
                  accessibilityRole="button"
                  accessibilityLabel="Forgot Password?"
                  style={({ pressed }) => [
                    pressed && { opacity: 0.72 },
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <Text style={styles.forgotLink}>Forgot Password?</Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* Primary Sign Up / Log In CTA */}
          <Pressable
            onPress={handleSubmit}
            accessibilityRole="button"
            accessibilityLabel={mode === 'signup' ? 'Sign Up' : 'Log In'}
            style={({ pressed }) => [
              styles.submitOuter,
              pressed && { opacity: 0.92, transform: [{ scale: 0.985 }] },
              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            ]}
          >
            <LinearGradient
              colors={['#6E23CE', '#4532A9', PURPLE_CTA]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.submitGrad}
            >
              <Text style={styles.submitText}>
                {mode === 'signup' ? 'Sign Up' : 'Log In'}
              </Text>
            </LinearGradient>
          </Pressable>

          {/* Switch Signup <-> Login Link */}
          <View style={styles.switchRow}>
            <Text style={styles.switchPrompt}>
              {mode === 'signup'
                ? 'Already have an account? '
                : "Don't have an account? "}
            </Text>
            <Pressable
              onPress={() => {
                setMode((prev) => (prev === 'signup' ? 'login' : 'signup'));
                setErrorMsg(null);
              }}
              accessibilityRole="button"
              style={({ pressed }) => [
                pressed && { opacity: 0.72 },
                Platform.OS === 'web' &&
                  ({ outlineStyle: 'none' } as ViewStyle),
              ]}
            >
              <Text style={styles.switchLink}>
                {mode === 'signup' ? 'Log In' : 'Sign Up'}
              </Text>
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
  heroHeader: {
    paddingBottom: 24,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    alignItems: 'center',
  },
  navRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navSpacer: {
    width: 36,
    height: 36,
  },
  heroTitle: {
    marginTop: 14,
    fontSize: 27,
    lineHeight: 33,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  heroSub: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 19,
    fontFamily: Fonts.bodyRegular,
    color: '#E2D9FA',
    textAlign: 'center',
  },
  formBody: {
    paddingTop: 22,
  },
  googleBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    ...Shadows.pill,
  },
  googleBtnText: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  orRow: {
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E0F6',
  },
  orText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
    letterSpacing: 0.8,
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
  errorBannerText: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#B91C1C',
  },
  fieldsStack: {
    gap: 15,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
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
  rulesList: {
    gap: 4,
    marginTop: 2,
    paddingLeft: 2,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  ruleDot: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyBold,
    color: Colors.grey,
  },
  ruleText: {
    fontSize: 12.5,
    lineHeight: 17,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: 2,
  },
  forgotLink: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  submitOuter: {
    marginTop: 22,
    borderRadius: 14,
    overflow: 'hidden',
    ...Shadows.card,
  },
  submitGrad: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: 16,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  switchRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchPrompt: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  switchLink: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
});
