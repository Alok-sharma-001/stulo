import React, { useState } from 'react';
import {
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { StudentAvatar } from '../components/StudentAvatar';
import {
  APP_IMAGES,
  INITIAL_REFERRALS,
  REFERRAL_CODE,
} from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';

interface ReferralScreenProps {
  onBack: () => void;
  onToast: (msg: string) => void;
}

type ReferralTab = 'how' | 'referrals';

const STEPS = [
  {
    num: '1',
    bg: '#EDE9FE',
    fg: '#4532A9',
    title: 'Share your link or code',
    desc: 'Send your referral code to a friend on WhatsApp or anywhere you like.',
  },
  {
    num: '2',
    bg: '#DCFCE7',
    fg: '#15803D',
    title: 'Your friend joins',
    desc: 'They sign up with your code and can earn official merch too.',
  },
  {
    num: '3',
    bg: '#FEF3C7',
    fg: '#B45309',
    title: 'We approve their moment',
    desc: 'Once their first moment is approved, you get +1 Aura point.',
  },
] as const;

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const WHATSAPP_GREEN = '#1CA856';

export function ReferralScreen({ onBack, onToast }: ReferralScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [tab, setTab] = useState<ReferralTab>('how');
  const [copied, setCopied] = useState(false);

  const joinedCount = INITIAL_REFERRALS.length;
  const approvedCount = INITIAL_REFERRALS.filter(
    (r) => r.status === 'approved'
  ).length;
  const pendingCount = joinedCount - approvedCount;

  const shareText = `Join me on Stulo! Use my referral code ${REFERRAL_CODE} when signing up and earn Aura points together.`;

  const handleCopyCode = async () => {
    try {
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard?.writeText
      ) {
        await navigator.clipboard.writeText(REFERRAL_CODE);
      }
    } catch {
      // Clipboard fallback silently ignored in sandboxed environments
    }
    setCopied(true);
    onToast(`Referral code ${REFERRAL_CODE} copied`);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleWhatsAppInvite = async () => {
    if (Platform.OS !== 'web') {
      const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
      try {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
          return;
        }
      } catch {
        // Fall through to feedback toast
      }
    }
    await handleShare();
  };

  const handleShare = async () => {
    try {
      if (Platform.OS === 'web') {
        if (
          typeof navigator !== 'undefined' &&
          typeof navigator.share === 'function'
        ) {
          await navigator.share({
            title: 'Join Stulo',
            text: shareText,
          });
          return;
        }
        if (
          typeof navigator !== 'undefined' &&
          navigator.clipboard?.writeText
        ) {
          await navigator.clipboard.writeText(shareText);
        }
        onToast(`Invite link with code ${REFERRAL_CODE} ready to share`);
        return;
      }
      await Share.share({ message: shareText });
    } catch {
      onToast(`Share code ${REFERRAL_CODE} with friends`);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 112 + insets.bottom,
        }}
      >
        {/* Top Hero Image with Uploaded Refer & Earn Art + Clean Non-Overlapping Toggle Header */}
        <LinearGradient
          colors={['#5726DC', '#4A20CE', '#3D19BA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.heroWrap}
        >
          <View
            style={[
              styles.overlayBar,
              {
                paddingTop: Math.max(insets.top, 12),
                paddingHorizontal: hPad,
              },
            ]}
          >
            <AnimatedPressable
              onPress={onBack}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Back to Community"
              style={styles.backCircle}
            >
              <Ionicons name="chevron-back" size={20} color={DARK_INK} />
            </AnimatedPressable>

            <View style={styles.topSegmentWrap}>
              {(
                [
                  { key: 'how', label: 'How to Win' },
                  { key: 'referrals', label: 'My Referrals' },
                ] as const
              ).map((item) => {
                const active = tab === item.key;
                return (
                  <Pressable
                    key={item.key}
                    onPress={() => setTab(item.key)}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: active }}
                    style={[
                      styles.topSegmentBtn,
                      active && styles.topSegmentBtnActive,
                      Platform.OS === 'web' &&
                        ({ outlineStyle: 'none' } as ViewStyle),
                    ]}
                  >
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.topSegmentText,
                        active && styles.topSegmentTextActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.heroImgBox}>
            <Image
              source={APP_IMAGES.referEarnHero}
              fadeDuration={0}
              resizeMode="contain"
              style={styles.heroImg}
            />
          </View>
        </LinearGradient>

        {/* TAB 1: HOW TO WIN */}
        {tab === 'how' ? (
          <View style={[styles.body, { paddingHorizontal: hPad }]}>
            <FadeInView delay={30}>
              <View style={styles.merchBadge}>
                <Text style={styles.merchBadgeText}>STULO OFFICIAL MERCH</Text>
              </View>

              <Text style={styles.headline}>Share. Join. Earn.</Text>
              <Text style={styles.subheadline}>
                Every friend who joins and gets approved earns you a point. More
                friends, more points.
              </Text>
            </FadeInView>

            {/* 3-Step Flow Card with Dashed Connector */}
            <FadeInView delay={70} style={styles.stepsCard}>
              {STEPS.map((step, idx) => {
                const isLast = idx === STEPS.length - 1;
                return (
                  <View key={step.num} style={styles.stepRow}>
                    <View style={styles.stepRail}>
                      <View
                        style={[
                          styles.stepCircle,
                          { backgroundColor: step.bg },
                        ]}
                      >
                        <Text
                          style={[styles.stepNum, { color: step.fg }]}
                        >
                          {step.num}
                        </Text>
                      </View>
                      {!isLast && <View style={styles.stepDashedLine} />}
                    </View>

                    <View
                      style={[
                        styles.stepCopyCol,
                        !isLast && styles.stepCopyGap,
                      ]}
                    >
                      <Text style={styles.stepTitle}>{step.title}</Text>
                      <Text style={styles.stepDesc}>{step.desc}</Text>
                    </View>
                  </View>
                );
              })}
            </FadeInView>

            {/* Deep Indigo Referral Code Card */}
            <FadeInView delay={110}>
              <LinearGradient
                colors={['#1E0C47', '#2F156C', '#481DA5']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.codeCard}
              >
                <View style={styles.codeLeft}>
                  <Text style={styles.codeEyebrow}>YOUR REFERRAL CODE</Text>
                  <Text style={styles.codeValue}>{REFERRAL_CODE}</Text>
                </View>

                <Pressable
                  onPress={handleCopyCode}
                  accessibilityRole="button"
                  accessibilityLabel="Copy referral code"
                  style={({ pressed }) => [
                    styles.copyBtn,
                    pressed && { opacity: 0.88, transform: [{ scale: 0.97 }] },
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <Ionicons
                    name={copied ? 'checkmark' : 'copy-outline'}
                    size={15}
                    color={DARK_INK}
                  />
                  <Text style={styles.copyBtnText}>
                    {copied ? 'Copied' : 'Copy'}
                  </Text>
                </Pressable>
              </LinearGradient>
            </FadeInView>

            {/* Warm Yellow Bonus Card */}
            <FadeInView delay={145} style={styles.bonusCard}>
              <Text style={styles.bonusTitle}>
                {'More friends =\nmore points'}
              </Text>
              <View style={styles.bonusPill}>
                <Text style={styles.bonusPillText}>+1 per friend</Text>
              </View>
            </FadeInView>
          </View>
        ) : (
          /* TAB 2: MY REFERRALS */
          <View style={[styles.body, { paddingHorizontal: hPad }]}>
            <FadeInView delay={30} style={styles.statsCard}>
              <View style={styles.statCell}>
                <Text style={styles.statVal}>{joinedCount}</Text>
                <Text style={styles.statLabel}>Joined</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statCell}>
                <Text style={[styles.statVal, { color: PURPLE_CTA }]}>
                  +{approvedCount}
                </Text>
                <Text style={styles.statLabel}>Aura Earned</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statCell}>
                <Text style={styles.statVal}>{pendingCount}</Text>
                <Text style={styles.statLabel}>Pending</Text>
              </View>
            </FadeInView>

            <FadeInView delay={70} style={styles.quickCodeBar}>
              <View style={styles.quickCodeMeta}>
                <Text style={styles.quickCodeLabel}>Invite Code</Text>
                <Text style={styles.quickCodeVal}>{REFERRAL_CODE}</Text>
              </View>
              <Pressable
                onPress={handleCopyCode}
                style={({ pressed }) => [
                  styles.quickCopyBtn,
                  pressed && { opacity: 0.85 },
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
              >
                <Ionicons
                  name={copied ? 'checkmark' : 'copy-outline'}
                  size={14}
                  color={PURPLE_CTA}
                />
                <Text style={styles.quickCopyText}>
                  {copied ? 'Copied' : 'Copy'}
                </Text>
              </Pressable>
            </FadeInView>

            <Text style={styles.referralsHeading}>Invited Peers</Text>

            <View style={styles.referralsCard}>
              {INITIAL_REFERRALS.map((ref, idx) => {
                const isLast = idx === INITIAL_REFERRALS.length - 1;
                const approved = ref.status === 'approved';
                return (
                  <View
                    key={ref.id}
                    style={[
                      styles.referralRow,
                      !isLast && styles.referralRowDivider,
                    ]}
                  >
                    <StudentAvatar
                      name={ref.name}
                      size={42}
                      borderWidth={1.5}
                      borderColor="#EDE9FE"
                    />
                    <View style={styles.referralInfoCol}>
                      <Text style={styles.referralName} numberOfLines={1}>
                        {ref.name}
                      </Text>
                      <Text style={styles.referralMeta} numberOfLines={1}>
                        {ref.info} · {ref.joinedDate}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusPill,
                        approved ? styles.statusApproved : styles.statusPending,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          approved
                            ? styles.statusTextApproved
                            : styles.statusTextPending,
                        ]}
                      >
                        {approved ? `+${ref.auraEarned} Aura` : 'Pending'}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Sticky Bottom Invite Bar */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingHorizontal: hPad,
            paddingBottom: Math.max(insets.bottom, 14),
          },
        ]}
      >
        <Pressable
          onPress={handleWhatsAppInvite}
          accessibilityRole="button"
          accessibilityLabel="Invite on WhatsApp"
          style={({ pressed }) => [
            styles.whatsappBtn,
            pressed && { opacity: 0.9, transform: [{ scale: 0.985 }] },
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
          ]}
        >
          <Ionicons name="logo-whatsapp" size={18} color={Colors.white} />
          <Text style={styles.whatsappBtnText}>Invite on WhatsApp</Text>
        </Pressable>

        <Pressable
          onPress={handleShare}
          accessibilityRole="button"
          accessibilityLabel="Share referral link"
          style={({ pressed }) => [
            styles.shareCircleBtn,
            pressed && { opacity: 0.85, transform: [{ scale: 0.96 }] },
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
          ]}
        >
          <Ionicons name="share-social-outline" size={20} color={DARK_INK} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgSoft,
  },
  heroWrap: {
    width: '100%',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#4A20CE',
    paddingBottom: 12,
  },
  heroImgBox: {
    width: '100%',
    height: 152,
    paddingHorizontal: 16,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImg: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
  },
  overlayBar: {
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  topSegmentWrap: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    padding: 3,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.pill,
  },
  topSegmentBtn: {
    flex: 1,
    height: '100%',
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topSegmentBtnActive: {
    backgroundColor: '#431C97',
  },
  topSegmentText: {
    fontSize: 13,
    fontFamily: Fonts.bodySemiBold,
    color: '#374151',
  },
  topSegmentTextActive: {
    color: Colors.white,
    fontFamily: Fonts.displayBold,
  },
  body: {
    paddingTop: 18,
  },
  merchBadge: {
    alignSelf: 'flex-start',
    backgroundColor: DARK_INK,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  merchBadgeText: {
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 0.9,
    color: Colors.white,
    fontFamily: Fonts.displayBold,
  },
  headline: {
    marginTop: 10,
    fontSize: 28,
    lineHeight: 33,
    color: DARK_INK,
    fontFamily: Fonts.displayExtraBold,
    letterSpacing: -0.5,
  },
  subheadline: {
    marginTop: 6,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#4B5563',
    fontFamily: Fonts.bodyRegular,
  },
  stepsCard: {
    marginTop: 18,
    backgroundColor: Colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.lineSoft,
    padding: 18,
    ...Shadows.card,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 13,
  },
  stepRail: {
    width: 28,
    alignItems: 'center',
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
  },
  stepDashedLine: {
    width: 0,
    flex: 1,
    minHeight: 18,
    marginVertical: 4,
    borderLeftWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#D6D1E8',
  },
  stepCopyCol: {
    flex: 1,
    minWidth: 0,
    paddingTop: 2,
  },
  stepCopyGap: {
    paddingBottom: 18,
  },
  stepTitle: {
    fontSize: 14.5,
    lineHeight: 19,
    color: DARK_INK,
    fontFamily: Fonts.displayBold,
  },
  stepDesc: {
    marginTop: 3,
    fontSize: 12.5,
    lineHeight: 17.5,
    color: Colors.grey,
    fontFamily: Fonts.bodyRegular,
  },
  codeCard: {
    marginTop: 16,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    ...Shadows.card,
  },
  codeLeft: {
    flex: 1,
    minWidth: 0,
  },
  codeEyebrow: {
    fontSize: 10.5,
    letterSpacing: 1.2,
    color: 'rgba(255, 255, 255, 0.72)',
    fontFamily: Fonts.displayBold,
  },
  codeValue: {
    marginTop: 6,
    fontSize: 25,
    lineHeight: 30,
    letterSpacing: 4.5,
    color: '#FDE68A',
    fontFamily: Fonts.displayExtraBold,
  },
  copyBtn: {
    backgroundColor: Colors.white,
    borderRadius: 999,
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  copyBtnText: {
    fontSize: 13.5,
    color: DARK_INK,
    fontFamily: Fonts.bodySemiBold,
  },
  bonusCard: {
    marginTop: 12,
    borderRadius: 18,
    backgroundColor: '#FEF0B2',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingHorizontal: 18,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  bonusTitle: {
    fontSize: 14.5,
    lineHeight: 19,
    color: DARK_INK,
    fontFamily: Fonts.displayBold,
  },
  bonusPill: {
    backgroundColor: DARK_INK,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  bonusPillText: {
    fontSize: 12,
    color: Colors.white,
    fontFamily: Fonts.displayBold,
  },
  statsCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.lineSoft,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.card,
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statVal: {
    fontSize: 21,
    lineHeight: 25,
    color: DARK_INK,
    fontFamily: Fonts.displayExtraBold,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 11.5,
    color: Colors.grey,
    fontFamily: Fonts.bodyMedium,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.lineSoft,
  },
  quickCodeBar: {
    marginTop: 12,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.lineSoft,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quickCodeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  quickCodeLabel: {
    fontSize: 12.5,
    color: Colors.grey,
    fontFamily: Fonts.bodyMedium,
  },
  quickCodeVal: {
    fontSize: 14.5,
    letterSpacing: 1.8,
    color: DARK_INK,
    fontFamily: Fonts.displayBold,
  },
  quickCopyBtn: {
    backgroundColor: '#EDE9FE',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  quickCopyText: {
    fontSize: 12,
    color: PURPLE_CTA,
    fontFamily: Fonts.bodySemiBold,
  },
  referralsHeading: {
    marginTop: 18,
    marginBottom: 10,
    fontSize: 15.5,
    color: DARK_INK,
    fontFamily: Fonts.displayBold,
  },
  referralsCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.lineSoft,
    overflow: 'hidden',
    ...Shadows.card,
  },
  referralRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  referralRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.lineSoft,
  },
  referralInfoCol: {
    flex: 1,
    minWidth: 0,
  },
  referralName: {
    fontSize: 14.5,
    color: DARK_INK,
    fontFamily: Fonts.displayBold,
  },
  referralMeta: {
    marginTop: 2,
    fontSize: 12,
    color: Colors.grey,
    fontFamily: Fonts.bodyRegular,
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusApproved: {
    backgroundColor: '#DCFCE7',
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
  },
  statusTextApproved: {
    color: '#15803D',
  },
  statusTextPending: {
    color: '#B45309',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.lineSoft,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  whatsappBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: WHATSAPP_GREEN,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadows.pill,
  },
  whatsappBtnText: {
    fontSize: 15,
    color: Colors.white,
    fontFamily: Fonts.displayBold,
  },
  shareCircleBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
