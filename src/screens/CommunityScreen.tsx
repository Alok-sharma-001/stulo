import React, { useMemo, useState } from 'react';
import {
  Image,
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuraLeaderboard } from '../components/AuraLeaderboard';
import { AuraRankBanner } from '../components/AuraRankBanner';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { AnimatedPressable, BrandButton, FadeInView } from '../components/Motion';
import { StudentAvatar } from '../components/StudentAvatar';
import {
  APP_IMAGES,
  CONNECTIONS,
  INITIAL_INCOMING,
  INITIAL_SENT,
  PEOPLE,
} from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import {
  IncomingRequest,
  ScreenName,
  SentRequest,
  StudentFilters,
} from '../types';
import { useResponsiveLayout } from '../utils/responsive';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type CommPane = 'discover' | 'network' | 'requests';

interface CommunityScreenProps {
  studentFilters: StudentFilters;
  onOpenStudentFilterSheet: () => void;
  onNavigate: (screen: ScreenName) => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

interface TopAuraTile {
  rank: number;
  name: string;
  aura: string;
  bg: string;
  border: string;
  scoreColor: string;
}

const TOP_AURA_TILES: TopAuraTile[] = [
  {
    rank: 1,
    name: 'Aarav Mehta',
    aura: '459',
    bg: '#FCE38A',
    border: '#D97706',
    scoreColor: '#B45309',
  },
  {
    rank: 2,
    name: 'Diya Nair',
    aura: '356.5',
    bg: '#BCE8C8',
    border: '#64748B',
    scoreColor: '#374151',
  },
  {
    rank: 3,
    name: 'Kabir Rao',
    aura: '159',
    bg: '#E9C8F5',
    border: '#B45309',
    scoreColor: '#9A3412',
  },
  {
    rank: 4,
    name: 'Riya Patel',
    aura: '150',
    bg: '#FCD5CE',
    border: '#7C3AED',
    scoreColor: '#6D28D9',
  },
  {
    rank: 5,
    name: 'Ishaan Verma',
    aura: '60.5',
    bg: '#BFDBFE',
    border: '#6366F1',
    scoreColor: '#3730A3',
  },
];

const SUGGESTED_PEOPLE = [
  { id: 'p2', name: 'Diya', sub: '5 mutuals', bannerBg: '#96D9B3' },
  { id: 'p4', name: 'Riya', sub: '8 mutuals', bannerBg: '#CBA8EE' },
  { id: 'p3', name: 'Kabir', sub: 'Same year', bannerBg: '#F8C79F' },
] as const;

export function CommunityScreen({
  studentFilters,
  onOpenStudentFilterSheet,
  onNavigate,
  onToast,
}: CommunityScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad, contentWidth } = useResponsiveLayout();

  const [pane, setPane] = useState<CommPane>('discover');
  const [studentQuery, setStudentQuery] = useState('');
  const [networkQuery, setNetworkQuery] = useState('');
  const [reqTab, setReqTab] = useState<'incoming' | 'sent'>('incoming');

  const [requestedIds, setRequestedIds] = useState<Record<string, boolean>>({});
  const [incoming, setIncoming] = useState<IncomingRequest[]>(INITIAL_INCOMING);
  const [sent, setSent] = useState<SentRequest[]>(INITIAL_SENT);
  const [acceptedIds, setAcceptedIds] = useState<Record<string, boolean>>({});
  const [leaderboardVisible, setLeaderboardVisible] = useState(false);

  const suggestedWidth = useMemo(() => {
    const avail = contentWidth - hPad * 2;
    if (contentWidth < 500) {
      return Math.min(182, Math.max(164, Math.floor((avail - 10) / 2.08)));
    }
    return Math.max(164, Math.floor((avail - 24) / 3));
  }, [contentWidth, hPad]);

  const filteredStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase();
    return PEOPLE.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.branch.toLowerCase().includes(q) &&
        !p.degree.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (
        studentFilters.college !== 'All Colleges' &&
        p.college !== studentFilters.college
      ) {
        return false;
      }
      if (studentFilters.branch !== 'Any' && p.branch !== studentFilters.branch) {
        return false;
      }
      if (
        studentFilters.year !== 'Any' &&
        !p.year.startsWith(studentFilters.year)
      ) {
        return false;
      }
      return true;
    });
  }, [studentQuery, studentFilters]);

  const filteredConns = useMemo(() => {
    const q = networkQuery.trim().toLowerCase();
    return CONNECTIONS.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.info.toLowerCase().includes(q)
    );
  }, [networkQuery]);

  const toggleConnect = (id: string, displayName?: string) => {
    setRequestedIds((prev) => {
      const next = !prev[id];
      if (displayName) {
        onToast(
          next
            ? `Connection request sent to ${displayName}`
            : `Cancelled request to ${displayName}`
        );
      }
      return { ...prev, [id]: next };
    });
  };

  const handleAccept = (id: string) => {
    setAcceptedIds((prev) => ({ ...prev, [id]: true }));
    onToast('Connection accepted!');
    setTimeout(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setIncoming((prev) => prev.filter((item) => item.id !== id));
    }, 800);
  };

  const handleDecline = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIncoming((prev) => prev.filter((item) => item.id !== id));
  };

  const handleWithdraw = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSent((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + 14,
          paddingBottom: 112 + insets.bottom,
        }}
      >
        {/* Clean Light Header */}
        <View style={[styles.header, { paddingHorizontal: hPad }]}>
          <View style={styles.headerLeft}>
            <Text style={styles.h1}>Community</Text>
            <Text style={styles.sub}>Connect, learn, grow together</Text>
          </View>

          <AnimatedPressable
            style={styles.referPillBtn}
            onPress={() => onNavigate('referral')}
            accessibilityLabel="Refer and earn Aura"
          >
            <Text style={styles.referPillText}>Refer</Text>
          </AnimatedPressable>
        </View>

        {/* Segmented Filter Tabs Row (Home White + Lavender Pill Style) */}
        <View style={[styles.tabsRow, { marginHorizontal: hPad }]}>
          {(
            [
              { key: 'discover', label: 'Discover' },
              { key: 'network', label: 'My Network' },
              {
                key: 'requests',
                label:
                  incoming.length > 0
                    ? `Requests (${incoming.length})`
                    : 'Requests',
              },
            ] as const
          ).map((tab) => {
            const active = pane === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setPane(tab.key)}
                style={[
                  styles.tabPill,
                  active && styles.tabPillActive,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
              >
                <Text
                  numberOfLines={1}
                  style={[styles.tabPillText, active && styles.tabPillTextActive]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* PANE 1: DISCOVER */}
        {pane === 'discover' && (
          <View>
            {/* Top Aura this week */}
            <View style={styles.sectionBlock}>
              <Text style={[styles.sectionTitle, { paddingHorizontal: hPad }]}>
                Top Aura this week
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                decelerationRate="fast"
                contentContainerStyle={[
                  styles.auraRowContent,
                  { paddingHorizontal: hPad },
                ]}
              >
                {TOP_AURA_TILES.map((tile) => (
                  <AnimatedPressable
                    key={tile.rank}
                    onPress={() => setLeaderboardVisible(true)}
                    style={[
                      styles.auraTile,
                      {
                        backgroundColor: tile.bg,
                        borderColor: tile.border,
                      },
                    ]}
                  >
                    <StudentAvatar name={tile.name} fill fallbackBg={tile.bg} />
                    <LinearGradient
                      colors={['transparent', 'rgba(19, 16, 38, 0.48)']}
                      style={styles.auraScrim}
                      pointerEvents="none"
                    />
                    <View style={styles.auraRankBadge}>
                      <Text style={styles.auraRankText}>{tile.rank}</Text>
                    </View>
                    <View style={styles.auraScorePill}>
                      <Text
                        style={[
                          styles.auraScoreText,
                          { color: tile.scoreColor },
                        ]}
                      >
                        {tile.aura}
                      </Text>
                    </View>
                  </AnimatedPressable>
                ))}
              </ScrollView>
            </View>

            {/* Interactive Your Rank Banner Card */}
            <FadeInView delay={40} style={{ paddingHorizontal: hPad, marginTop: 14 }}>
              <AuraRankBanner
                rank={7}
                aura="128"
                delta="up 2 this week"
                onOpenLeaderboard={() => setLeaderboardVisible(true)}
                onSelectTip={(key) => {
                  if (key === 'refer') {
                    onNavigate('referral');
                  } else if (key === 'connect') {
                    onToast('Tip: Connect with peers below for +5 weekly Aura');
                  }
                }}
              />
            </FadeInView>

            {/* People you should know (Pastel Arch Cards) */}
            <View style={styles.sectionBlock}>
              <Text style={[styles.sectionTitle, { paddingHorizontal: hPad }]}>
                People you should know
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                decelerationRate="fast"
                contentContainerStyle={[
                  styles.suggestRow,
                  { paddingHorizontal: hPad },
                ]}
              >
                {SUGGESTED_PEOPLE.map((person) => {
                  const requested = !!requestedIds[person.id];
                  const archRadius = Math.ceil(suggestedWidth / 2);
                  return (
                    <View
                      key={person.id}
                      style={[
                        styles.suggestArchCard,
                        {
                          width: suggestedWidth,
                          backgroundColor: person.bannerBg,
                          borderTopLeftRadius: archRadius,
                          borderTopRightRadius: archRadius,
                        },
                      ]}
                    >
                      <StudentAvatar
                        name={person.name}
                        size={68}
                        borderWidth={3}
                        borderColor="rgba(255,255,255,0.92)"
                        style={styles.suggestAvatar}
                      />
                      <View style={styles.suggestInsetBox}>
                        <Text
                          style={styles.suggestMetaLine}
                          numberOfLines={1}
                          adjustsFontSizeToFit
                          minimumFontScale={0.85}
                        >
                          {person.name} · {person.sub}
                        </Text>
                        <View style={styles.suggestActions}>
                          <Pressable
                            onPress={() => toggleConnect(person.id, person.name)}
                            style={({ pressed }) => [
                              styles.suggestActionPill,
                              styles.connectBtnPrimary,
                              requested && styles.connectBtnRequested,
                              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                              pressed && { opacity: 0.85 },
                            ]}
                          >
                            <Text
                              numberOfLines={1}
                              style={[
                                styles.connectBtnText,
                                requested && styles.connectBtnTextRequested,
                              ]}
                            >
                              {requested ? 'Requested' : 'Connect'}
                            </Text>
                          </Pressable>
                          <Pressable
                            onPress={() => onNavigate('msg')}
                            accessibilityLabel={`Chat with ${person.name}`}
                            style={({ pressed }) => [
                              styles.suggestActionPill,
                              styles.suggestChatPill,
                              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                              pressed && { opacity: 0.82 },
                            ]}
                          >
                            <Text style={styles.suggestChatText}>Chat</Text>
                          </Pressable>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </ScrollView>
            </View>

            {/* Refer & Earn Promo Card */}
            <FadeInView
              delay={60}
              style={{ paddingHorizontal: hPad, marginTop: 18 }}
            >
              <AnimatedPressable
                onPress={() => onNavigate('referral')}
                accessibilityLabel="Open Refer and Earn screen"
              >
                <LinearGradient
                  colors={['#1E0C47', '#35177C', '#4D21B0']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.referralBanner}
                >
                  <Image
                    source={APP_IMAGES.referEarnHero}
                    fadeDuration={0}
                    resizeMode="cover"
                    style={styles.referralThumb}
                  />
                  <View style={styles.referralCopyCol}>
                    <View style={styles.referralBadge}>
                      <Text style={styles.referralBadgeText}>+1 AURA / FRIEND</Text>
                    </View>
                    <Text style={styles.referralBannerTitle} numberOfLines={1}>
                      Refer & Earn Merch
                    </Text>
                    <Text style={styles.referralBannerSub} numberOfLines={1}>
                      Share code XJ9GJB with friends
                    </Text>
                  </View>
                  <View style={styles.referralArrowCircle}>
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={PURPLE_CTA}
                    />
                  </View>
                </LinearGradient>
              </AnimatedPressable>
            </FadeInView>

            {/* All students */}
            <View style={[styles.sectionBlock, { paddingHorizontal: hPad }]}>
              <View style={styles.allStudentsHead}>
                <Text style={styles.sectionTitleNoPad}>All students</Text>
                <Pressable
                  onPress={onOpenStudentFilterSheet}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  accessibilityLabel="Filter students"
                  style={styles.filterTextBtn}
                >
                  <Icon name="sliders" size={14} color={PURPLE_CTA} />
                  <Text style={styles.filterTextBtnLabel}>Filter</Text>
                </Pressable>
              </View>

              <TextInput
                style={[
                  styles.allSearchInput,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                placeholder="Search by name or skill"
                placeholderTextColor={Colors.greyLight}
                value={studentQuery}
                onChangeText={setStudentQuery}
              />

              {filteredStudents.length > 0 ? (
                <View style={styles.studentsListCard}>
                  {filteredStudents.map((person, index) => {
                    const requested = !!requestedIds[person.id];
                    const isLast = index === filteredStudents.length - 1;
                    return (
                      <View
                        key={person.id}
                        style={[
                          styles.studentRow,
                          !isLast && styles.studentRowDivider,
                        ]}
                      >
                        <StudentAvatar
                          name={person.name}
                          size={42}
                          borderWidth={1.5}
                          borderColor={PURPLE_SOFT}
                        />
                        <View style={{ flex: 1, minWidth: 0 }}>
                          <Text style={styles.studentName} numberOfLines={1}>
                            {person.name}
                          </Text>
                          <Text style={styles.studentMeta} numberOfLines={1}>
                            {person.degree} {person.year} · {person.aura} Aura
                          </Text>
                        </View>
                        <Pressable
                          onPress={() => toggleConnect(person.id, person.name)}
                          style={({ pressed }) => [
                            styles.rowConnectBtn,
                            requested && styles.rowConnectBtnRequested,
                            pressed && { opacity: 0.85 },
                          ]}
                        >
                          <Text
                            style={[
                              styles.rowConnectBtnText,
                              requested && styles.rowConnectBtnTextRequested,
                            ]}
                          >
                            {requested ? 'Requested' : 'Connect'}
                          </Text>
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
              ) : (
                <EmptyState
                  compact
                  icon="users"
                  title="No matching students"
                  subtitle="Try searching a different name or branch."
                  ctaLabel="Reset search"
                  onCtaPress={() => setStudentQuery('')}
                />
              )}
            </View>
          </View>
        )}

        {/* PANE 2: MY NETWORK */}
        {pane === 'network' && (
          <View style={{ paddingHorizontal: hPad, marginTop: 18 }}>
            <View style={styles.networkSummaryCard}>
              <View>
                <Text style={styles.networkCount}>90</Text>
                <Text style={styles.networkLabel}>Your campus connections</Text>
              </View>
              <Pressable
                style={styles.requestsChipBtn}
                onPress={() => setPane('requests')}
              >
                <Text style={styles.requestsChipText}>
                  {incoming.length} pending requests
                </Text>
              </Pressable>
            </View>

            <TextInput
              style={[
                styles.allSearchInput,
                { marginTop: 14 },
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              ]}
              placeholder="Search your connections"
              placeholderTextColor={Colors.greyLight}
              value={networkQuery}
              onChangeText={setNetworkQuery}
            />

            <View style={[styles.studentsListCard, { marginTop: 12 }]}>
              {filteredConns.length > 0 ? (
                filteredConns.map((c, idx) => (
                  <View
                    key={c.id}
                    style={[
                      styles.studentRow,
                      idx < filteredConns.length - 1 && styles.studentRowDivider,
                    ]}
                  >
                    <StudentAvatar
                      name={c.name}
                      size={42}
                      borderWidth={1.5}
                      borderColor={PURPLE_SOFT}
                    />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.studentName} numberOfLines={1}>
                        {c.name}
                      </Text>
                      <Text style={styles.studentMeta} numberOfLines={1}>
                        {c.info} · {c.mutual} mutuals
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => onNavigate('msg')}
                      style={({ pressed }) => [
                        styles.rowConnectBtn,
                        pressed && { opacity: 0.85 },
                      ]}
                    >
                      <Text style={styles.rowConnectBtnText}>Message</Text>
                    </Pressable>
                  </View>
                ))
              ) : (
                <View style={{ padding: 20 }}>
                  <EmptyState
                    compact
                    icon="users"
                    title="No connections found"
                    subtitle="Try another name."
                  />
                </View>
              )}
            </View>
          </View>
        )}

        {/* PANE 3: REQUESTS */}
        {pane === 'requests' && (
          <View style={{ paddingHorizontal: hPad, marginTop: 18 }}>
            <View style={styles.reqSwitchRow}>
              <Pressable
                style={[styles.reqTab, reqTab === 'incoming' && styles.reqTabOn]}
                onPress={() => setReqTab('incoming')}
              >
                <Text
                  style={[
                    styles.reqTabText,
                    reqTab === 'incoming' && styles.reqTabTextOn,
                  ]}
                >
                  Incoming ({incoming.length})
                </Text>
              </Pressable>
              <Pressable
                style={[styles.reqTab, reqTab === 'sent' && styles.reqTabOn]}
                onPress={() => setReqTab('sent')}
              >
                <Text
                  style={[
                    styles.reqTabText,
                    reqTab === 'sent' && styles.reqTabTextOn,
                  ]}
                >
                  Sent ({sent.length})
                </Text>
              </Pressable>
            </View>

            <View style={{ marginTop: 14, gap: 12 }}>
              {reqTab === 'incoming' ? (
                incoming.length > 0 ? (
                  incoming.map((r) => {
                    const accepted = !!acceptedIds[r.id];
                    return (
                      <View key={r.id} style={styles.reqCard}>
                        <View style={styles.reqCardTop}>
                          <StudentAvatar
                            name={r.name}
                            size={42}
                            borderWidth={1.5}
                            borderColor={PURPLE_SOFT}
                          />
                          <View style={{ flex: 1, minWidth: 0 }}>
                            <Text style={styles.studentName}>{r.name}</Text>
                            <Text style={styles.studentMeta}>
                              {r.info} · {r.mutual} mutuals
                            </Text>
                          </View>
                          <Text style={styles.reqTime}>{r.time}</Text>
                        </View>
                        {accepted ? (
                          <View style={styles.acceptedBanner}>
                            <Icon name="check" size={14} color={Colors.okText} />
                            <Text style={styles.acceptedBannerText}>
                              Connected
                            </Text>
                          </View>
                        ) : (
                          <View style={styles.reqBtnRow}>
                            <BrandButton
                              label="Accept"
                              height={36}
                              style={{ flex: 1 }}
                              onPress={() => handleAccept(r.id)}
                            />
                            <BrandButton
                              label="Decline"
                              variant="secondary"
                              height={36}
                              style={{ flex: 1 }}
                              onPress={() => handleDecline(r.id)}
                            />
                          </View>
                        )}
                      </View>
                    );
                  })
                ) : (
                  <EmptyState
                    compact
                    icon="check"
                    title="No incoming requests"
                    subtitle="You’re all caught up!"
                    ctaLabel="Back to Discover"
                    onCtaPress={() => setPane('discover')}
                  />
                )
              ) : sent.length > 0 ? (
                sent.map((s) => (
                  <View key={s.id} style={styles.reqCard}>
                    <View style={styles.reqCardTop}>
                      <StudentAvatar
                        name={s.name}
                        size={42}
                        borderWidth={1.5}
                        borderColor={PURPLE_SOFT}
                      />
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.studentName}>{s.name}</Text>
                        <Text style={styles.studentMeta}>
                          {s.info} · {s.time}
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => handleWithdraw(s.id)}
                        style={styles.helpBtn}
                      >
                        <Text style={styles.helpBtnText}>Withdraw</Text>
                      </Pressable>
                    </View>
                  </View>
                ))
              ) : (
                <EmptyState
                  compact
                  icon="users"
                  title="No pending sent requests"
                  subtitle="Connect with classmates in Discover."
                  ctaLabel="Discover Students"
                  onCtaPress={() => setPane('discover')}
                />
              )}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Unified Clean Leaderboard Modal */}
      <Modal
        visible={leaderboardVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLeaderboardVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setLeaderboardVisible(false)}
        >
          <Pressable
            style={styles.modalSheet}
            onPress={(ev) => ev.stopPropagation()}
          >
            <AuraLeaderboard
              onViewCampus={() => onToast('Showing Test Campus leaderboard')}
              onViewProfile={() => {
                setLeaderboardVisible(false);
                onNavigate('prof');
              }}
              onClose={() => setLeaderboardVisible(false)}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerLeft: {
    flex: 1,
    minWidth: 0,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  referPillBtn: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: PURPLE_CTA,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  referPillText: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  h1: {
    fontSize: 27,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
    letterSpacing: -0.4,
  },
  sub: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
  reqPillBtn: {
    height: 42,
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: PURPLE_SOFT,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    ...Shadows.pill,
  },
  reqPillBtnActive: {
    backgroundColor: '#DDD6FE',
    borderColor: PURPLE_CTA,
  },
  reqPillText: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  tabsRow: {
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.line,
    flexDirection: 'row',
    padding: 3,
    marginTop: 16,
    ...Shadows.pill,
  },
  tabPill: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: PURPLE_SOFT,
  },
  tabPillText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  tabPillTextActive: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  sectionBlock: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    marginBottom: 12,
  },
  sectionTitleNoPad: {
    fontSize: 16.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    marginBottom: 12,
  },
  auraRowContent: {
    gap: 10,
    paddingBottom: 2,
  },
  auraTile: {
    width: 78,
    height: 94,
    borderRadius: 16,
    borderWidth: 2,
    paddingBottom: 6,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  auraScrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 38,
    zIndex: 1,
  },
  auraRankBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    zIndex: 2,
    width: 19,
    height: 19,
    borderRadius: 6,
    backgroundColor: PURPLE_SOFT,
    borderWidth: 1,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  auraRankText: {
    fontSize: 10,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  auraScorePill: {
    zIndex: 2,
    paddingHorizontal: 9,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  auraScoreText: {
    fontSize: 10.5,
    fontFamily: Fonts.displayBold,
  },
  suggestRow: {
    gap: 12,
    paddingBottom: 4,
  },
  suggestArchCard: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    padding: 8,
    paddingTop: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  suggestAvatar: {
    marginBottom: 12,
  },
  suggestInsetBox: {
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 18,
    paddingHorizontal: 9,
    paddingVertical: 10,
    alignItems: 'center',
  },
  suggestMetaLine: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    textAlign: 'center',
  },
  suggestActions: {
    flexDirection: 'column',
    gap: 6,
    marginTop: 9,
    width: '100%',
  },
  suggestActionPill: {
    width: '100%',
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectBtnPrimary: {
    backgroundColor: PURPLE_CTA,
  },
  connectBtnRequested: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  connectBtnText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  connectBtnTextRequested: {
    color: PURPLE_CTA,
  },
  suggestChatPill: {
    backgroundColor: PURPLE_SOFT,
  },
  suggestChatText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  helpStack: {
    gap: 12,
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: 16,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    overflow: 'hidden',
  },
  helpMediaLeft: {
    width: 88,
    minHeight: 110,
    position: 'relative',
    borderRightWidth: 1,
    borderRightColor: '#F3F1F9',
  },
  helpContentRight: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 13,
    paddingHorizontal: 14,
    justifyContent: 'space-between',
  },
  helpMeta: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  helpTitle: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    marginTop: 4,
    marginBottom: 10,
  },
  helpFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  helpTopic: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  helpBtn: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  helpBtnDone: {
    backgroundColor: PURPLE_SOFT,
  },
  helpBtnText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  helpBtnTextDone: {
    color: PURPLE_CTA,
  },
  featuredGroupCard: {
    borderRadius: 16,
    backgroundColor: PURPLE_SOFT,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  groupName: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  groupMembers: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
  joinBtn: {
    height: 36,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  joinBtnJoined: {
    backgroundColor: PURPLE_SOFT,
    borderColor: PURPLE_CTA,
  },
  joinBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  joinBtnTextJoined: {
    color: PURPLE_CTA,
  },
  referralBanner: {
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...Shadows.card,
  },
  referralThumb: {
    width: 66,
    height: 58,
    borderRadius: 12,
  },
  referralCopyCol: {
    flex: 1,
    minWidth: 0,
  },
  referralBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(253, 230, 138, 0.2)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 3,
  },
  referralBadgeText: {
    fontSize: 9.5,
    letterSpacing: 0.6,
    color: '#FDE68A',
    fontFamily: Fonts.displayBold,
  },
  referralBannerTitle: {
    fontSize: 15,
    color: Colors.white,
    fontFamily: Fonts.displayBold,
  },
  referralBannerSub: {
    marginTop: 2,
    fontSize: 12,
    color: 'rgba(255,255,255,0.78)',
    fontFamily: Fonts.bodyRegular,
  },
  referralArrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  allStudentsHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterTextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: PURPLE_SOFT,
  },
  filterTextBtnLabel: {
    fontSize: 12,
    fontFamily: Fonts.bodyBold,
    color: PURPLE_CTA,
  },
  allSearchInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    fontSize: 13.5,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
  },
  studentsListCard: {
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  studentRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
  },
  studentName: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  studentMeta: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
  rowConnectBtn: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: PURPLE_SOFT,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowConnectBtnRequested: {
    backgroundColor: Colors.white,
    borderColor: Colors.line,
  },
  rowConnectBtnText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  rowConnectBtnTextRequested: {
    color: Colors.grey,
  },
  networkSummaryCard: {
    borderRadius: 16,
    backgroundColor: PURPLE_SOFT,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  networkCount: {
    fontSize: 24,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  networkLabel: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
    marginTop: 2,
  },
  requestsChipBtn: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  requestsChipText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  reqSwitchRow: {
    flexDirection: 'row',
    height: 42,
    backgroundColor: Colors.white,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 3,
    ...Shadows.pill,
  },
  reqTab: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reqTabOn: {
    backgroundColor: PURPLE_SOFT,
  },
  reqTabText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  reqTabTextOn: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  reqCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: Colors.white,
    padding: 14,
    gap: 12,
  },
  reqCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  reqTime: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  reqBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  acceptedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.lg,
  },
  acceptedBannerText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: Colors.okText,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(17, 24, 39, 0.55)',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  modalSheet: {
    maxHeight: '88%',
  },
});
