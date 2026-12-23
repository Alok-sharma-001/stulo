import React, { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  EditProfileModal,
  ProfileFormState,
} from '../components/EditProfileModal';
import {
  CAMPUSES,
  CampusOption,
  SelectCampusModal,
} from '../components/SelectCampusModal';
import { SettingsModal } from '../components/SettingsModal';
import { StudentAvatar } from '../components/StudentAvatar';
import { APP_IMAGES, PROFILE_DATA } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';

function pickHeroPhoto(
  onPicked: (uri: string) => void,
  onFallback: () => void
) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    onFallback();
    return;
  }
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    if (typeof URL !== 'undefined' && URL.createObjectURL) {
      onPicked(URL.createObjectURL(file));
    }
  };
  input.click();
}

interface ProfileScreenProps {
  about: string;
  selectedCampus?: CampusOption;
  onSelectCampus?: (campus: CampusOption) => void;
  onBack?: () => void;
  onEditAbout: () => void;
  onSaveAbout?: (next: string) => void;
  onShare: () => void;
  onOpenOrganizerPortal?: () => void;
  onLogout?: () => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function ProfileScreen({
  about,
  selectedCampus,
  onSelectCampus,
  onSaveAbout,
  onShare,
  onOpenOrganizerPortal,
  onLogout,
  onToast,
}: ProfileScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [editOpen, setEditOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);

  const activeCampus = selectedCampus ?? CAMPUSES[1];

  const [profile, setProfile] = useState<ProfileFormState>({
    fullName: PROFILE_DATA.name,
    email: 'aloks92440@gmail.com',
    phone: '',
    age: '20',
    degree: 'Bachelor of Technology (B.Tech.)',
    year: '3rd Year',
    educationLevel: 'Undergraduate',
    relationshipStatus: '',
    interests: [],
    about,
  });

  useEffect(() => {
    setProfile((prev) => (prev.about === about ? prev : { ...prev, about }));
  }, [about]);

  const handleSaveProfile = (next: ProfileFormState) => {
    setProfile(next);
    if (next.about !== about) {
      onSaveAbout?.(next.about);
    }
    setEditOpen(false);
    onToast('Profile updated');
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 112 + insets.bottom }}
      >
        {/* Full-Bleed Profile Photo Hero + Stulo Gradient Overlay */}
        <View style={styles.heroZone}>
          <Image
            source={
              profile.photoUri ? { uri: profile.photoUri } : APP_IMAGES.avatarAlok
            }
            fadeDuration={0}
            resizeMode="cover"
            style={styles.heroPhotoBg}
          />
          <LinearGradient
            colors={[
              'rgba(23, 9, 54, 0.58)',
              'rgba(27, 9, 71, 0.14)',
              'rgba(59, 24, 140, 0.68)',
              '#FAF9FE',
            ]}
            locations={[0, 0.34, 0.76, 1]}
            style={[
              styles.heroOverlay,
              { paddingTop: insets.top + 12, paddingHorizontal: hPad },
            ]}
          >
            {/* Top Bar: Left Change Photo | Centered Profile Pill | Right Settings */}
            <View style={styles.heroTopRow}>
              <Pressable
                onPress={() =>
                  pickHeroPhoto(
                    (uri) => {
                      setProfile((prev) => ({ ...prev, photoUri: uri }));
                      onToast('Profile photo updated');
                    },
                    () => setEditOpen(true)
                  )
                }
                accessibilityLabel="Change profile photo"
                style={({ pressed }) => [
                  styles.settingsBtn,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                  pressed && { opacity: 0.82 },
                ]}
              >
                <Ionicons name="camera-outline" size={19} color={Colors.white} />
              </Pressable>

              <Pressable
                onPress={() => setEditOpen(true)}
                accessibilityLabel="Open Edit Profile"
                style={({ pressed }) => [
                  styles.profileGlassPill,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                  pressed && { opacity: 0.88 },
                ]}
              >
                <View style={styles.pillAvatarWrap}>
                  <StudentAvatar
                    name={profile.fullName}
                    size={36}
                    borderWidth={1.5}
                    borderColor="rgba(255,255,255,0.9)"
                    image={profile.photoUri ? { uri: profile.photoUri } : undefined}
                  />
                  <View style={styles.pillStatusDot} />
                </View>

                <View style={styles.pillMetaCol}>
                  <Text style={styles.pillName} numberOfLines={1}>
                    {profile.fullName.toUpperCase()}
                  </Text>
                  <Text style={styles.pillAge} numberOfLines={1}>
                    {profile.age ? `Age ${profile.age}` : 'Age -'}
                  </Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => setSettingsOpen(true)}
                accessibilityLabel="Settings"
                style={({ pressed }) => [
                  styles.settingsBtn,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                  pressed && { opacity: 0.82 },
                ]}
              >
                <Ionicons
                  name="settings-outline"
                  size={20}
                  color={Colors.white}
                />
              </Pressable>
            </View>

            {/* Open Photo Window Showing Profile Image Clearly */}
            <View style={styles.monogramWrap} pointerEvents="none" />

            {/* Three Rounded Metric Cards: Connections | Campus Rank | Aura Points */}
            <View style={styles.metricsRow}>
              <View style={styles.metricCard}>
                <View
                  style={[styles.metricIconCircle, { backgroundColor: '#DBEAFE' }]}
                >
                  <Ionicons name="people-outline" size={18} color="#2563EB" />
                </View>
                <Text style={styles.metricValue}>{PROFILE_DATA.legion}</Text>
                <Text style={styles.metricLabel} numberOfLines={1}>
                  Connections
                </Text>
              </View>

              <View style={styles.metricCard}>
                <View
                  style={[styles.metricIconCircle, { backgroundColor: '#FEF3C7' }]}
                >
                  <Ionicons name="trophy-outline" size={18} color="#D97706" />
                </View>
                <Text style={styles.metricValue}>{PROFILE_DATA.rank}</Text>
                <Text style={styles.metricLabel} numberOfLines={1}>
                  Campus Rank
                </Text>
              </View>

              <View style={styles.metricCard}>
                <View
                  style={[styles.metricIconCircle, { backgroundColor: PURPLE_SOFT }]}
                >
                  <Ionicons name="flash-outline" size={18} color={PURPLE_CTA} />
                </View>
                <Text style={styles.metricValue}>{PROFILE_DATA.aura}</Text>
                <Text style={styles.metricLabel} numberOfLines={1}>
                  Aura Points
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Main Content Stack */}
        <View style={[styles.bodyStack, { paddingHorizontal: hPad }]}>
          {/* 3-Column Academic Strip Matching Reference */}
          <View style={styles.academicStrip}>
            <View style={styles.academicLeft}>
              <Text style={styles.academicYear} numberOfLines={1}>
                {profile.year}
              </Text>
              <Text style={styles.academicLevel} numberOfLines={1}>
                {profile.educationLevel}
              </Text>
            </View>

            <View style={styles.academicDivider} />

            <View style={styles.academicMid}>
              <Text style={styles.academicMidTop} numberOfLines={1}>
                CSE
              </Text>
              <Text style={styles.academicMidSub} numberOfLines={1}>
                Sem 6
              </Text>
            </View>

            <View style={styles.academicDivider} />

            <View style={styles.academicRight}>
              <Text style={styles.academicDegree} numberOfLines={2}>
                {profile.degree}
              </Text>
            </View>
          </View>

          {/* Two Side-by-Side Action Cards: Edit Profile | Share Profile */}
          <View style={styles.ctaRow}>
            <Pressable
              onPress={() => setEditOpen(true)}
              style={({ pressed }) => [
                styles.editBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.85 },
              ]}
            >
              <Ionicons name="pencil-outline" size={16} color="#4F46E5" />
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </Pressable>

            <Pressable
              onPress={onShare}
              style={({ pressed }) => [
                styles.shareBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.85 },
              ]}
            >
              <Ionicons name="share-social-outline" size={16} color="#4F46E5" />
              <Text style={styles.shareBtnText}>Share Profile</Text>
            </Pressable>
          </View>

          {onOpenOrganizerPortal ? (
            <Pressable
              onPress={onOpenOrganizerPortal}
              accessibilityRole="button"
              accessibilityLabel="Open Organizer Portal"
              style={({ pressed }) => [
                styles.organizerPortalCard,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.9 },
              ]}
            >
              <View style={styles.organizerIconBox}>
                <Ionicons name="briefcase-outline" size={19} color={Colors.white} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.organizerCardTitle}>
                  Host Jobs, Internships & Events
                </Text>
                <Text style={styles.organizerCardSub} numberOfLines={1}>
                  Switch to Organizer & Recruiter Portal
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={PURPLE_CTA} />
            </Pressable>
          ) : null}

          {/* Unified Campus & Profile Details Card Matching Screenshot */}
          <View style={styles.detailsCard}>
            <Pressable
              onPress={() => setCampusOpen(true)}
              accessibilityLabel="Change campus"
              style={({ pressed }) => [
                styles.detailsHeaderBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.78 },
              ]}
            >
              <View style={styles.campusCardLeft}>
                <Ionicons name="school-outline" size={20} color={PURPLE_CTA} />
                <Text style={styles.campusCardTitle} numberOfLines={1}>
                  {activeCampus.name.toUpperCase()}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={16}
                color={Colors.greyLight}
              />
            </Pressable>

            <View style={styles.detailField}>
              <Text style={styles.detailLabel}>DEGREE</Text>
              <Text style={styles.detailValue}>{profile.degree}</Text>
            </View>
            <View style={styles.detailDivider} />

            <View style={styles.detailField}>
              <Text style={styles.detailLabel}>STATUS</Text>
              <View style={styles.statusValueRow}>
                <View style={styles.statusAmberDot} />
                <Text style={styles.detailValue}>Verification Pending</Text>
              </View>
            </View>
            <View style={styles.detailDivider} />

            <View style={styles.detailField}>
              <Text style={styles.detailLabel}>RELATIONSHIP STATUS</Text>
              <Text style={styles.detailValue}>
                {profile.relationshipStatus || 'Not specified'}
              </Text>
            </View>
            <View style={styles.detailDivider} />

            <View style={styles.detailField}>
              <Text style={styles.detailLabel}>INTERESTED IN</Text>
              {profile.interests.length > 0 ? (
                <View style={styles.interestsWrap}>
                  {profile.interests.map((item) => (
                    <View key={item} style={styles.interestPill}>
                      <Text style={styles.interestPillText}>{item}</Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={styles.detailValue}>Not specified</Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      <EditProfileModal
        visible={editOpen}
        value={profile}
        onClose={() => setEditOpen(false)}
        onSave={handleSaveProfile}
        onToast={onToast}
      />

      <SettingsModal
        visible={settingsOpen}
        fullName={profile.fullName}
        email={profile.email}
        onClose={() => setSettingsOpen(false)}
        onLogout={onLogout}
        onToast={onToast}
      />

      <SelectCampusModal
        visible={campusOpen}
        selectedId={activeCampus.id}
        onSelect={(campus) => {
          onSelectCampus?.(campus);
          setCampusOpen(false);
        }}
        onClose={() => setCampusOpen(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FE',
  },
  heroZone: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#1B0947',
  },
  heroPhotoBg: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    paddingBottom: 14,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  profileGlassPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(19, 16, 38, 0.45)',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    paddingLeft: 6,
    paddingRight: 16,
    paddingVertical: 5,
    maxWidth: '68%',
  },
  pillAvatarWrap: {
    position: 'relative',
  },
  pillStatusDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#F59E0B',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  pillMetaCol: {
    minWidth: 0,
  },
  pillName: {
    fontSize: 13.5,
    lineHeight: 16,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
    letterSpacing: 0.3,
  },
  pillAge: {
    fontSize: 11,
    lineHeight: 14,
    fontFamily: Fonts.bodyMedium,
    color: 'rgba(255,255,255,0.78)',
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramWrap: {
    height: 152,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E5DFF7',
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
  metricIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    marginTop: 8,
    fontSize: 21,
    lineHeight: 25,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  metricLabel: {
    marginTop: 3,
    fontSize: 11.5,
    lineHeight: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  bodyStack: {
    paddingTop: 14,
    gap: 14,
  },
  academicStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  academicLeft: {
    flex: 1.05,
    minWidth: 0,
  },
  academicYear: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  academicLevel: {
    marginTop: 2,
    fontSize: 11.5,
    lineHeight: 15,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  academicDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#DDD6FE',
    marginHorizontal: 10,
  },
  academicMid: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 46,
  },
  academicMidTop: {
    fontSize: 13,
    lineHeight: 17,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  academicMidSub: {
    marginTop: 1,
    fontSize: 11,
    lineHeight: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  academicRight: {
    flex: 1.25,
    minWidth: 0,
    alignItems: 'flex-end',
  },
  academicDegree: {
    fontSize: 12.5,
    lineHeight: 17,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
    textAlign: 'right',
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  editBtn: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    ...Shadows.pill,
  },
  editBtnText: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  shareBtn: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    ...Shadows.pill,
  },
  shareBtnText: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  organizerPortalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: 16,
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  organizerIconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  organizerCardTitle: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  organizerCardSub: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: PURPLE_CTA,
    marginTop: 1,
  },
  detailsCard: {
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5DFF7',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 14,
    ...Shadows.card,
  },
  detailsHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
  },
  campusCardLeft: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  campusCardTitle: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
    letterSpacing: 0.4,
  },
  detailField: {
    paddingVertical: 11,
    gap: 5,
  },
  detailLabel: {
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.9,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
  },
  detailValue: {
    fontSize: 15,
    lineHeight: 20,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  detailDivider: {
    height: 1,
    backgroundColor: '#ECE9F5',
  },
  statusValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusAmberDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F59E0B',
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 2,
  },
  interestPill: {
    backgroundColor: PURPLE_SOFT,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  interestPillText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
  },
});
