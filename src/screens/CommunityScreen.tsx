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
import Svg, {
  Circle,
  Defs,
  LinearGradient as SvgLinearGradient,
  Path,
  Stop,
} from 'react-native-svg';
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

interface SuggestedPersonItem {
  id: string;
  name: string;
  fullName: string;
  degreeYear: string;
  aura: string;
  topRank: number;
  ringPct: number;
  mutualNames: [string, string, string];
  mutualSummary: string;
}

const SUGGESTED_PEOPLE: SuggestedPersonItem[] = [
  {
    id: 'p2',
    name: 'Diya Nair',
    fullName: 'Diya Nair',
    degreeYear: 'B.Tech ECE · 2nd Year',
    aura: '356.5',
    topRank: 2,
    ringPct: 0.72,
    mutualNames: ['Riya Patel', 'Aarav Mehta', 'Kabir Rao'],
    mutualSummary: 'Riya, Aarav and 3 others know her',
  },
  {
    id: 'p4',
    name: 'Riya Patel',
    fullName: 'Riya Patel',
    degreeYear: 'B.Tech CSE · 3rd Year',
    aura: '150',
    topRank: 4,
    ringPct: 0.58,
    mutualNames: ['Diya Nair', 'Aarav Mehta', 'Ishaan Verma'],
    mutualSummary: 'Diya, Aarav and 6 others know her',
  },
  {
    id: 'p3',
    name: 'Kabir Rao',
    fullName: 'Kabir Rao',
    degreeYear: 'B.Tech CSE · 3rd Year',
    aura: '159',
    topRank: 3,
    ringPct: 0.64,
    mutualNames: ['Aarav Mehta', 'Diya Nair', 'Meera Iyer'],
    mutualSummary: 'Aarav, Diya and 2 others know him',
  },
  {
    id: 'p1',
    name: 'Aarav Mehta',
    fullName: 'Aarav Mehta',
    degreeYear: 'B.Tech CSE · 3rd Year',
    aura: '459',
    topRank: 1,
    ringPct: 0.92,
    mutualNames: ['Diya Nair', 'Riya Patel', 'Kabir Rao'],
    mutualSummary: 'Diya, Riya and 8 others know him',
  },
];

function buildScallopedBannerPath(): string {
  const w = 360;
  const h = 116;
  const count = 16;
  const step = w / count;
  const parts: string[] = [`M 0 5`];
  for (let i = 0; i < count; i += 1) {
    const x1 = i * step + step * 0.25;
    const xm = i * step + step * 0.5;
    const x2 = (i + 1) * step;
    parts.push(`Q ${x1.toFixed(2)} 0 ${xm.toFixed(2)} 5`);
    parts.push(`T ${x2.toFixed(2)} 5`);
  }
  parts.push(`L ${w} ${h - 5}`);
  for (let i = count - 1; i >= 0; i -= 1) {
    const x1 = i * step + step * 0.75;
    const xm = i * step + step * 0.5;
    const x2 = i * step;
    parts.push(`Q ${x1.toFixed(2)} ${h} ${xm.toFixed(2)} ${h - 5}`);
    parts.push(`T ${x2.toFixed(2)} ${h - 5}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

const SCALLOPED_BANNER_PATH = buildScallopedBannerPath();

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
      return Math.min(316, Math.max(276, avail - 36));
    }
    return Math.max(290, Math.floor((avail - 24) / 2));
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

            {/* People you should know (Profile Strip Cards Matching Reference) */}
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
                  const r = 34;
                  const circ = 2 * Math.PI * r;
                  const dash = circ * person.ringPct;
                  return (
                    <View
                      key={person.id}
                      style={[styles.profileStripCard, { width: suggestedWidth }]}
                    >
                      {/* Subtle Lavender Quarter-Circle Corner Accent */}
                      <View
                        pointerEvents="none"
                        style={styles.stripCornerDecor}
                      />

                      {/* Top Row: Segmented Aura Ring Avatar + Identity & Badges */}
                      <View style={styles.stripTopRow}>
                        <View style={styles.stripAvatarRingBox}>
                          <Svg
                            width={74}
                            height={74}
                            viewBox="0 0 74 74"
                            style={StyleSheet.absoluteFillObject}
                          >
                            <Circle
                              cx={37}
                              cy={37}
                              r={r}
                              stroke="#E5E7EB"
                              strokeWidth={3}
                              fill="none"
                            />
                            <Circle
                              cx={37}
                              cy={37}
                              r={r}
                              stroke="#FBBF24"
                              strokeWidth={3}
                              strokeLinecap="round"
                              strokeDasharray={`${dash.toFixed(1)} ${circ.toFixed(1)}`}
                              rotation={-90}
                              origin="37, 37"
                              fill="none"
                            />
                          </Svg>
                          <StudentAvatar
                            name={person.fullName}
                            size={60}
                            borderWidth={2}
                            borderColor={Colors.white}
                          />
                        </View>

                        <View style={styles.stripIdentityCol}>
                          <View style={styles.stripNameRow}>
                            <Text style={styles.stripName} numberOfLines={1}>
                              {person.name}
                            </Text>
                            <Ionicons
                              name="checkmark-circle"
                              size={16}
                              color="#3B82F6"
                            />
                          </View>

                          <Text style={styles.stripDegree} numberOfLines={1}>
                            {person.degreeYear}
                          </Text>

                          <View style={styles.stripBadgeRow}>
                            <View style={styles.stripAuraPill}>
                              <Text style={styles.stripAuraPillText}>
                                {person.aura} Aura
                              </Text>
                            </View>
                            <View style={styles.stripTopPill}>
                              <Text style={styles.stripTopPillText}>
                                Top {person.topRank}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>

                      {/* Middle Mutual Connections Strip */}
                      <View style={styles.stripMutualBar}>
                        <View style={styles.stripMutualAvatars}>
                          {person.mutualNames.map((mName, mIdx) => (
                            <View
                              key={mName}
                              style={[
                                styles.stripMutualDotWrap,
                                mIdx > 0 && { marginLeft: -7 },
                              ]}
                            >
                              <StudentAvatar
                                name={mName}
                                size={22}
                                borderWidth={1.5}
                                borderColor={Colors.white}
                              />
                            </View>
                          ))}
                        </View>
                        <Text
                          style={styles.stripMutualText}
                          numberOfLines={1}
                        >
                          {person.mutualSummary}
                        </Text>
                      </View>

                      {/* Bottom Full Connect Pill + Circular Chat Button */}
                      <View style={styles.stripBottomActions}>
                        <Pressable
                          onPress={() => toggleConnect(person.id, person.name)}
                          style={({ pressed }) => [
                            styles.stripConnectBtn,
                            requested && styles.stripConnectBtnDone,
                            Platform.OS === 'web' &&
                              ({ outlineStyle: 'none' } as ViewStyle),
                            pressed && { opacity: 0.88 },
                          ]}
                        >
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.stripConnectBtnText,
                              requested && styles.stripConnectBtnTextDone,
                            ]}
                          >
                            {requested ? 'Requested' : 'Connect'}
                          </Text>
                        </Pressable>

                        <Pressable
                          onPress={() => onNavigate('msg')}
                          accessibilityLabel={`Chat with ${person.name}`}
                          style={({ pressed }) => [
                            styles.stripChatCircleBtn,
                            Platform.OS === 'web' &&
                              ({ outlineStyle: 'none' } as ViewStyle),
                            pressed && { opacity: 0.85 },
                          ]}
                        >
                          <Ionicons
                            name="chatbubble-outline"
                            size={18}
                            color={PURPLE_CTA}
                          />
                        </Pressable>
                      </View>
                    </View>
                  );
                })}
              </ScrollView>
            </View>

            {/* Refer & Earn Scalloped Wavy Promo Strip (Purple Theme) */}
            <FadeInView
              delay={60}
              style={{ paddingHorizontal: hPad, marginTop: 18 }}
            >
              <AnimatedPressable
                onPress={() => onNavigate('referral')}
                accessibilityLabel="Open Refer and Earn screen"
                style={styles.referralWaveOuter}
              >
                <Svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 360 116"
                  preserveAspectRatio="none"
                  style={StyleSheet.absoluteFillObject}
                >
                  <Defs>
                    <SvgLinearGradient
                      id="referWaveGrad"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <Stop offset="0" stopColor="#1E0C47" />
                      <Stop offset="0.52" stopColor="#35177C" />
                      <Stop offset="1" stopColor="#4D21B0" />
                    </SvgLinearGradient>
                  </Defs>
                  <Path d={SCALLOPED_BANNER_PATH} fill="url(#referWaveGrad)" />
                </Svg>

                <View style={styles.referralWaveContent}>
                  <View style={styles.referralWaveLeft}>
                    <View style={styles.referralCheckRowMain}>
                      <Ionicons
                        name="checkbox-outline"
                        size={17}
                        color="#E9D5FF"
                      />
                      <Text
                        style={styles.referralWaveHeadline}
                        numberOfLines={1}
                      >
                        Refer Friends & Earn Aura
                      </Text>
                    </View>

                    <View style={styles.referralWaveDivider} />

                    <View style={styles.referralWaveBullets}>
                      <View style={styles.referralCheckItem}>
                        <Ionicons
                          name="checkbox-outline"
                          size={14}
                          color="#DDD6FE"
                        />
                        <Text style={styles.referralWaveBulletText}>
                          +1 Aura / Friend
                        </Text>
                      </View>
                      <View style={styles.referralCheckItem}>
                        <Ionicons
                          name="checkbox-outline"
                          size={14}
                          color="#DDD6FE"
                        />
                        <Text style={styles.referralWaveBulletText}>
                          Code: XJ9GJB
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.referralWaveArtWrap}>
                    <Image
                      source={APP_IMAGES.referEarnHero}
                      fadeDuration={0}
                      resizeMode="cover"
                      style={styles.referralWaveThumb}
                    />
                  </View>
                </View>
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
    paddingBottom: 6,
  },
  profileStripCard: {
    position: 'relative',
    backgroundColor: Colors.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
    overflow: 'hidden',
    ...Shadows.card,
  },
  stripCornerDecor: {
    position: 'absolute',
    top: -26,
    right: -26,
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#F3EEFF',
  },
  stripTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stripAvatarRingBox: {
    width: 74,
    height: 74,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  stripIdentityCol: {
    flex: 1,
    minWidth: 0,
  },
  stripNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stripName: {
    fontSize: 17,
    lineHeight: 21,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
    flexShrink: 1,
  },
  stripDegree: {
    marginTop: 2,
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  stripBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 7,
  },
  stripAuraPill: {
    backgroundColor: '#FEF3C7',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3.5,
  },
  stripAuraPillText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: '#92400E',
  },
  stripTopPill: {
    backgroundColor: '#EDE9FE',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3.5,
  },
  stripTopPillText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  stripMutualBar: {
    marginTop: 14,
    backgroundColor: '#F6F4FB',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  stripMutualAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stripMutualDotWrap: {
    borderRadius: 12,
  },
  stripMutualText: {
    flex: 1,
    minWidth: 0,
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  stripBottomActions: {
    marginTop: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stripConnectBtn: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stripConnectBtnDone: {
    backgroundColor: PURPLE_SOFT,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  stripConnectBtnText: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  stripConnectBtnTextDone: {
    color: PURPLE_CTA,
  },
  stripChatCircleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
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
  referralWaveOuter: {
    minHeight: 114,
    justifyContent: 'center',
    position: 'relative',
  },
  referralWaveContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingLeft: 16,
    paddingRight: 12,
    gap: 10,
  },
  referralWaveLeft: {
    flex: 1,
    minWidth: 0,
  },
  referralCheckRowMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  referralWaveHeadline: {
    flex: 1,
    fontSize: 14.5,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
  },
  referralWaveDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.16)',
    marginVertical: 8,
  },
  referralWaveBullets: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  referralCheckItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  referralWaveBulletText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  referralWaveArtWrap: {
    width: 82,
    height: 78,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.28)',
    backgroundColor: '#2A1069',
  },
  referralWaveThumb: {
    width: '100%',
    height: '100%',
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
