import React, { useMemo, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { WEB_MAX_SHELL_WIDTH } from '../utils/responsive';

interface SettingsModalProps {
  visible: boolean;
  fullName: string;
  email: string;
  onClose: () => void;
  onLogout?: () => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const LAVENDER_BG = '#EDE9FE';

type SettingsItemId =
  | 'whatsNew'
  | 'rules'
  | 'account'
  | 'verification'
  | 'saved'
  | 'blocked'
  | 'privacy'
  | 'delete'
  | 'notifications'
  | 'help'
  | 'bugs';

interface SettingsRowDef {
  id: SettingsItemId;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
}

interface SettingsSectionDef {
  key: string;
  title?: string;
  sectionIcon?: keyof typeof Ionicons.glyphMap;
  sectionIconColor?: string;
  rows: SettingsRowDef[];
}

const SETTINGS_SECTIONS: SettingsSectionDef[] = [
  {
    key: 'general',
    rows: [
      {
        id: 'whatsNew',
        label: "What's New",
        icon: 'sparkles',
        iconColor: '#F59E0B',
      },
      {
        id: 'rules',
        label: 'Rules',
        icon: 'document-text-outline',
        iconColor: DARK_INK,
      },
    ],
  },
  {
    key: 'profile',
    title: 'PROFILE',
    sectionIcon: 'person',
    sectionIconColor: '#2563EB',
    rows: [
      { id: 'account', label: 'Account Details', icon: 'person-circle-outline' },
      {
        id: 'verification',
        label: 'Verification Status',
        icon: 'shield-checkmark-outline',
      },
      { id: 'saved', label: 'Saved', icon: 'bookmark-outline' },
      { id: 'blocked', label: 'Blocked users', icon: 'ban-outline' },
    ],
  },
  {
    key: 'controls',
    title: 'CONTROLS',
    sectionIcon: 'options-outline',
    sectionIconColor: Colors.grey,
    rows: [
      { id: 'privacy', label: 'Privacy Controls', icon: 'lock-closed-outline' },
      { id: 'delete', label: 'Account Delete', icon: 'trash-outline' },
    ],
  },
  {
    key: 'notification',
    title: 'NOTIFICATION',
    sectionIcon: 'notifications',
    sectionIconColor: '#F59E0B',
    rows: [
      {
        id: 'notifications',
        label: 'Notifications Settings',
        icon: 'notifications-outline',
      },
    ],
  },
  {
    key: 'support',
    title: 'SUPPORT AND FEEDBACK',
    sectionIcon: 'chatbubble-ellipses-outline',
    sectionIconColor: Colors.grey,
    rows: [
      { id: 'help', label: 'Help Center', icon: 'help-circle-outline' },
      { id: 'bugs', label: 'Bugs and Suggestions', icon: 'bug-outline' },
    ],
  },
];

export function SettingsModal({
  visible,
  fullName,
  email,
  onClose,
  onLogout,
  onToast,
}: SettingsModalProps) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [activeDetail, setActiveDetail] = useState<SettingsItemId | null>(null);
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const [publicAura, setPublicAura] = useState(true);
  const [allowMsgReq, setAllowMsgReq] = useState(true);
  const [eventAlerts, setEventAlerts] = useState(true);
  const [communityAlerts, setCommunityAlerts] = useState(true);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SETTINGS_SECTIONS;
    return SETTINGS_SECTIONS.map((sec) => ({
      ...sec,
      rows: sec.rows.filter(
        (r) =>
          r.label.toLowerCase().includes(q) ||
          (sec.title ?? '').toLowerCase().includes(q)
      ),
    })).filter((sec) => sec.rows.length > 0);
  }, [query]);

  const activeRowLabel = useMemo(() => {
    for (const s of SETTINGS_SECTIONS) {
      const found = s.rows.find((r) => r.id === activeDetail);
      if (found) return found.label;
    }
    return '';
  }, [activeDetail]);

  const handleBackPress = () => {
    if (activeDetail) {
      setActiveDetail(null);
      return;
    }
    setQuery('');
    setLogoutConfirm(false);
    onClose();
  };

  const renderDetailView = () => {
    if (!activeDetail) return null;

    if (activeDetail === 'privacy') {
      return (
        <View style={styles.detailCard}>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Show Aura & Rank publicly</Text>
              <Text style={styles.toggleSub}>
                Appear on the weekly campus leaderboard
              </Text>
            </View>
            <Switch
              value={publicAura}
              onValueChange={setPublicAura}
              trackColor={{ false: '#E5E7EB', true: '#C4B5FD' }}
              thumbColor={publicAura ? PURPLE_CTA : Colors.white}
            />
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Allow message requests</Text>
              <Text style={styles.toggleSub}>
                Let classmates outside your network reach out
              </Text>
            </View>
            <Switch
              value={allowMsgReq}
              onValueChange={setAllowMsgReq}
              trackColor={{ false: '#E5E7EB', true: '#C4B5FD' }}
              thumbColor={allowMsgReq ? PURPLE_CTA : Colors.white}
            />
          </View>
        </View>
      );
    }

    if (activeDetail === 'notifications') {
      return (
        <View style={styles.detailCard}>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Event reminders</Text>
              <Text style={styles.toggleSub}>
                Reminders before registered hackathons & talks
              </Text>
            </View>
            <Switch
              value={eventAlerts}
              onValueChange={setEventAlerts}
              trackColor={{ false: '#E5E7EB', true: '#C4B5FD' }}
              thumbColor={eventAlerts ? PURPLE_CTA : Colors.white}
            />
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Community & chats</Text>
              <Text style={styles.toggleSub}>
                Connection requests, replies, and DMs
              </Text>
            </View>
            <Switch
              value={communityAlerts}
              onValueChange={setCommunityAlerts}
              trackColor={{ false: '#E5E7EB', true: '#C4B5FD' }}
              thumbColor={communityAlerts ? PURPLE_CTA : Colors.white}
            />
          </View>
        </View>
      );
    }

    const detailMap: Record<
      Exclude<SettingsItemId, 'privacy' | 'notifications'>,
      { heading: string; copy: string; actionLabel?: string }
    > = {
      whatsNew: {
        heading: 'Stulo Campus v2.4',
        copy: 'Interactive Aura Leaderboard banner, pastel arch peer suggestions, in-chat document sharing, and customizable Profile sections.',
      },
      rules: {
        heading: 'Campus Community Rules',
        copy: 'Be respectful in Ask & Help threads, collaborate honestly on hackathons, keep campus chats spam-free, and never share private IDs publicly.',
      },
      account: {
        heading: 'Account Details',
        copy: `Name: ${fullName}\nEmail: ${email}\nCampus: Vikrant University (Test Campus)`,
      },
      verification: {
        heading: 'Verification Status · Pending',
        copy: 'Student ID card review is pending for Test Campus. Present your campus ID at registration or re-submit for instant badge unlock.',
        actionLabel: 'Request Review',
      },
      saved: {
        heading: 'Saved Events & Notes',
        copy: 'Bookmarked hackathons, workshops, and study resources appear directly under your Home & Events saved filter.',
      },
      blocked: {
        heading: 'Blocked Users (0)',
        copy: 'You have not blocked anyone. Any user blocked from Messages or Community will appear here.',
      },
      delete: {
        heading: 'Delete Account',
        copy: 'Account deletion permanently removes your profile, Aura history, and saved registrations after a 7-day grace window.',
        actionLabel: 'Contact Support',
      },
      help: {
        heading: 'Help Center',
        copy: 'Need help with event passes, team registrations, or campus verification? Reach the student support desk at support@stulo.app.',
      },
      bugs: {
        heading: 'Bugs & Suggestions',
        copy: 'Spotted an issue or have an idea for your campus? Send feedback straight to the Stulo builders team.',
        actionLabel: 'Send Feedback Note',
      },
    };

    const info = detailMap[activeDetail];
    return (
      <View style={styles.detailCard}>
        <Text style={styles.detailHeading}>{info.heading}</Text>
        <Text style={styles.detailCopy}>{info.copy}</Text>
        {info.actionLabel ? (
          <Pressable
            onPress={() => {
              onToast(`${info.actionLabel} submitted`);
              setActiveDetail(null);
            }}
            style={styles.detailActionBtn}
          >
            <Text style={styles.detailActionText}>{info.actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleBackPress}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.pageShell}>
          {/* Header */}
          <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
            <Pressable
              onPress={handleBackPress}
              accessibilityLabel="Back from settings"
              style={({ pressed }) => [
                styles.backBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.8 },
              ]}
            >
              <Ionicons name="chevron-back" size={20} color={PURPLE_CTA} />
            </Pressable>
            <Text style={styles.headerTitle}>
              {activeDetail ? activeRowLabel : 'Settings'}
            </Text>
            <View style={{ width: 38 }} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollBody,
              { paddingBottom: 28 + insets.bottom },
            ]}
          >
            {activeDetail ? (
              renderDetailView()
            ) : (
              <>
                {/* Search Setting */}
                <View style={styles.searchBox}>
                  <Ionicons name="search" size={17} color={Colors.grey} />
                  <TextInput
                    style={[
                      styles.searchInput,
                      Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                    ]}
                    placeholder="Search setting"
                    placeholderTextColor={Colors.greyLight}
                    value={query}
                    onChangeText={setQuery}
                  />
                  {query.length > 0 ? (
                    <Pressable onPress={() => setQuery('')}>
                      <Ionicons name="close-circle" size={17} color={Colors.greyLight} />
                    </Pressable>
                  ) : null}
                </View>

                {filteredSections.map((sec) => (
                  <View key={sec.key} style={styles.sectionBlock}>
                    {sec.title ? (
                      <View style={styles.sectionLabelRow}>
                        {sec.sectionIcon ? (
                          <Ionicons
                            name={sec.sectionIcon}
                            size={14}
                            color={sec.sectionIconColor ?? Colors.grey}
                          />
                        ) : null}
                        <Text style={styles.sectionLabelText}>{sec.title}</Text>
                      </View>
                    ) : null}

                    <View style={styles.groupCard}>
                      {sec.rows.map((row, idx) => (
                        <Pressable
                          key={row.id}
                          onPress={() => setActiveDetail(row.id)}
                          style={({ pressed }) => [
                            styles.rowBtn,
                            idx < sec.rows.length - 1 && styles.rowDivider,
                            Platform.OS === 'web' &&
                              ({ outlineStyle: 'none' } as ViewStyle),
                            pressed && { backgroundColor: '#FAF9FE' },
                          ]}
                        >
                          <Ionicons
                            name={row.icon}
                            size={19}
                            color={row.iconColor ?? PURPLE_CTA}
                          />
                          <Text style={styles.rowLabel}>{row.label}</Text>
                          <Ionicons
                            name="chevron-forward"
                            size={17}
                            color={Colors.greyLight}
                          />
                        </Pressable>
                      ))}
                    </View>
                  </View>
                ))}

                {filteredSections.length === 0 ? (
                  <View style={styles.emptySearchBox}>
                    <Text style={styles.emptySearchText}>
                      No settings match “{query}”
                    </Text>
                  </View>
                ) : null}

                {/* Destructive Logout Button */}
                {logoutConfirm ? (
                  <View style={styles.logoutConfirmCard}>
                    <Text style={styles.logoutConfirmText}>
                      Sign out of Stulo ({email})?
                    </Text>
                    <View style={styles.logoutConfirmActions}>
                      <Pressable
                        onPress={() => setLogoutConfirm(false)}
                        style={styles.cancelBtn}
                      >
                        <Text style={styles.cancelBtnText}>Cancel</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          setLogoutConfirm(false);
                          onClose();
                          if (onLogout) {
                            onLogout();
                          } else {
                            onToast('Logged out of preview session');
                          }
                        }}
                        style={styles.confirmLogoutBtn}
                      >
                        <Text style={styles.confirmLogoutText}>Confirm Logout</Text>
                      </Pressable>
                    </View>
                  </View>
                ) : (
                  <Pressable
                    onPress={() => setLogoutConfirm(true)}
                    style={({ pressed }) => [
                      styles.logoutBtn,
                      Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                      pressed && { opacity: 0.85 },
                    ]}
                  >
                    <Ionicons
                      name="log-out-outline"
                      size={18}
                      color="#DC2626"
                    />
                    <Text style={styles.logoutText}>Logout</Text>
                  </Pressable>
                )}
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.25)',
    alignItems: 'center',
  },
  pageShell: {
    flex: 1,
    width: '100%',
    maxWidth: WEB_MAX_SHELL_WIDTH,
    backgroundColor: '#FAF9FE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 16,
  },
  searchBox: {
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 9,
    ...Shadows.pill,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
    paddingVertical: 0,
  },
  sectionBlock: {
    gap: 8,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 4,
  },
  sectionLabelText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
    letterSpacing: 0.7,
  },
  groupCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    overflow: 'hidden',
    ...Shadows.pill,
  },
  rowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
  },
  rowLabel: {
    flex: 1,
    fontSize: 14.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  logoutBtn: {
    marginTop: 6,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: '#DC2626',
  },
  logoutConfirmCard: {
    marginTop: 6,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
    padding: 14,
    gap: 12,
  },
  logoutConfirmText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
    textAlign: 'center',
  },
  logoutConfirmActions: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelBtn: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  confirmLogoutBtn: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmLogoutText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  emptySearchBox: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptySearchText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  detailCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
    gap: 10,
    ...Shadows.pill,
  },
  detailHeading: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  detailCopy: {
    fontSize: 13.5,
    lineHeight: 20,
    fontFamily: Fonts.bodyRegular,
    color: '#4B5563',
  },
  detailActionBtn: {
    alignSelf: 'flex-start',
    marginTop: 4,
    backgroundColor: LAVENDER_BG,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  detailActionText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  toggleTitle: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  toggleSub: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
});
