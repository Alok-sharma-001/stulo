import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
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
import { OrgAvatar } from '../components/Avatar';
import { CandidateQuizModal } from '../components/CandidateQuizModal';
import { CreateTeamModal } from '../components/CreateTeamModal';
import { Icon } from '../components/Icon';
import { AnimatedPressable, BrandButton } from '../components/Motion';
import {
  EVENTS,
  formatInr,
  formatTeamSize,
  STAGES,
} from '../data/mockData';
import { Colors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { EventItem, EventType, OpportunityStage } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

interface EventDetailScreenProps {
  eventId: number;
  events?: EventItem[];
  assessmentStage?: OpportunityStage;
  isSaved: boolean;
  isRegistered: boolean;
  onBack: () => void;
  onShare: () => void;
  onToggleSave: () => void;
  onRegister: () => void;
  onToast: (msg: string) => void;
}

type SectionKey = 'tl' | 'det' | 'pz' | 'faq';

const SECTION_TABS: { key: SectionKey; label: string }[] = [
  { key: 'tl', label: 'Stages & Timeline' },
  { key: 'det', label: 'Details' },
  { key: 'pz', label: 'Prizes' },
  { key: 'faq', label: 'FAQs' },
];

const TYPE_ICONS: Record<EventType, keyof typeof Ionicons.glyphMap> = {
  Hackathon: 'code-slash-outline',
  'Case Competition': 'briefcase-outline',
  Quiz: 'bulb-outline',
  Workshop: 'school-outline',
  Cultural: 'musical-notes-outline',
  Sports: 'trophy-outline',
};

const PURPLE_CTA = '#3B198C';
const DARK_INK = '#131026';

export function EventDetailScreen({
  eventId,
  events = EVENTS,
  assessmentStage,
  isSaved,
  isRegistered,
  onBack,
  onShare,
  onToggleSave,
  onRegister,
  onToast,
}: EventDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const { contentWidth, hPad, isCompact } = useResponsiveLayout();
  const giWidth = Math.floor((contentWidth - hPad * 2 - 10) / 2);
  const scrollRef = useRef<ScrollView>(null);
  const tabsScrollRef = useRef<ScrollView>(null);
  const tabLayouts = useRef<Record<SectionKey, { x: number; width: number }>>({
    tl: { x: 0, width: 120 },
    det: { x: 128, width: 70 },
    pz: { x: 206, width: 70 },
    faq: { x: 284, width: 65 },
  });
  const [activeTab, setActiveTab] = useState<SectionKey>('tl');
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({});
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [teamName, setTeamName] = useState('Stulo Builders');
  const [bannerRatio, setBannerRatio] = useState<number>(16 / 9);
  const sectionOffsets = useRef<Record<SectionKey, number>>({
    tl: 0,
    det: 0,
    pz: 0,
    faq: 0,
  });
  const programmaticScrollUntil = useRef<number>(0);

  const e = events.find((item) => item.id === eventId) ?? events[0] ?? EVENTS[0];
  const stages = STAGES[e.type];
  const activeAssessmentStage: OpportunityStage = assessmentStage ?? {
    id: 'r1-default',
    code: 'R1',
    name: `${e.title} · Screening Round`,
    subtitle: 'Assessment for opportunity',
    kind: 'assessment',
    duration: '00:30:00',
    purpose: 'Screening',
    skills: ['Problem Solving', e.cat],
    description: `Online assessment round for ${e.title}.`,
    questions: [],
  };
  const p1 = Math.round(e.prize * 0.5);
  const p2 = Math.round(e.prize * 0.3);
  const p3 = e.prize - p1 - p2;

  // Adapt hero banner height automatically to the image's natural aspect ratio
  useEffect(() => {
    const posterSource = e.poster;
    if (typeof posterSource === 'number') {
      const resolved = Image.resolveAssetSource(posterSource);
      if (resolved?.width && resolved?.height) {
        setBannerRatio(resolved.width / resolved.height);
      }
    } else if (
      posterSource &&
      typeof posterSource === 'object' &&
      'uri' in posterSource &&
      typeof posterSource.uri === 'string'
    ) {
      let active = true;
      Image.getSize(
        posterSource.uri,
        (w, h) => {
          if (active && w > 0 && h > 0) {
            setBannerRatio(w / h);
          }
        },
        () => {}
      );
      return () => {
        active = false;
      };
    }
  }, [e.poster]);

  // Clamp aspect ratio smoothly so any uploaded poster fits comfortably without awkward cropping
  const clampedRatio = Math.min(Math.max(bannerRatio, 0.78), 2.15);
  const bannerHeight = Math.min(
    Math.max(Math.round(contentWidth / clampedRatio), 196),
    420
  );

  // Sync horizontal tab bar scroll when active tab changes
  useEffect(() => {
    const layout = tabLayouts.current[activeTab];
    if (layout && tabsScrollRef.current) {
      tabsScrollRef.current.scrollTo({
        x: Math.max(0, layout.x - 20),
        animated: true,
      });
    }
  }, [activeTab]);

  const faqs = [
    [
      'Who can participate?',
      'Everyone can apply. Students of any college can register on Stulo.',
    ],
    [
      'Is there a registration fee?',
      e.fee
        ? `Yes, ${formatInr(e.fee)} per participant.`
        : 'No, it’s free to register.',
    ],
    [
      'Can I participate in a team?',
      e.max === 1
        ? 'This is an individual event.'
        : `Yes, teams of ${formatTeamSize(e).replace(' Members', '')} members are allowed.`,
    ],
  ];

  const infoItems: {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value: string;
  }[] = [
    {
      icon: 'people-outline',
      label: 'Team size',
      value: formatTeamSize(e),
    },
    {
      icon: e.venue ? 'location-outline' : 'globe-outline',
      label: e.venue ? 'Venue' : 'Mode',
      value: e.venue || e.mode,
    },
    {
      icon: 'ticket-outline',
      label: 'Entry',
      value: e.fee ? formatInr(e.fee) : 'Free',
    },
    {
      icon: 'time-outline',
      label: 'Registration',
      value: `${e.days} days left`,
    },
  ];

  const scrollToSection = (key: SectionKey) => {
    setActiveTab(key);
    programmaticScrollUntil.current = Date.now() + 550;
    const y = sectionOffsets.current[key] ?? 0;
    scrollRef.current?.scrollTo({ y: Math.max(0, y - 72), animated: true });
  };

  const handleScroll = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (Date.now() < programmaticScrollUntil.current) return;
    const { contentOffset, layoutMeasurement, contentSize } = ev.nativeEvent;
    const scrollY = contentOffset.y;

    // Reading anchor sits in the upper 36% of the viewport so every section activates before bottom clamp
    const anchor = scrollY + Math.round(layoutMeasurement.height * 0.36);
    const offsets = sectionOffsets.current;

    if (
      contentSize.height > layoutMeasurement.height &&
      scrollY + layoutMeasurement.height >= contentSize.height - 6
    ) {
      setActiveTab((prev) => (prev === 'faq' ? prev : 'faq'));
      return;
    }

    let nextTab: SectionKey = 'tl';
    if (offsets.faq > 0 && anchor >= offsets.faq) {
      nextTab = 'faq';
    } else if (offsets.pz > 0 && anchor >= offsets.pz) {
      nextTab = 'pz';
    } else if (offsets.det > 0 && anchor >= offsets.det) {
      nextTab = 'det';
    }
    setActiveTab((prev) => (prev === nextTab ? prev : nextTab));
  };

  const activeIdx = Math.max(
    0,
    SECTION_TABS.findIndex((t) => t.key === activeTab)
  );
  const roadmapProgressPct =
    ((activeIdx + 1) / SECTION_TABS.length) * 100;

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
      >
        {/* Adaptive Resolution Top Banner */}
        <View style={[styles.banner, { height: bannerHeight }]}>
          <Image
            source={e.poster}
            fadeDuration={0}
            style={styles.bannerImg}
            onLoad={(ev) => {
              const native = ev.nativeEvent as unknown as {
                source?: { width?: number; height?: number };
                target?: { naturalWidth?: number; naturalHeight?: number };
              };
              const w =
                native?.source?.width ?? native?.target?.naturalWidth ?? 0;
              const h =
                native?.source?.height ?? native?.target?.naturalHeight ?? 0;
              if (w > 0 && h > 0) {
                setBannerRatio(w / h);
              }
            }}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.48)', 'transparent']}
            style={styles.bannerOverlay}
          />
          <View
            style={[
              styles.dtop,
              { top: insets.top + 14, left: hPad, right: hPad },
            ]}
          >
            <AnimatedPressable
              style={styles.roundBtn}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              onPress={onBack}
              accessibilityLabel="Back"
            >
              <Icon name="back" size={21} color={Colors.white} />
            </AnimatedPressable>
            <View style={{ flex: 1 }} />
            <AnimatedPressable
              style={styles.roundBtn}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              onPress={onShare}
              accessibilityLabel="Share"
            >
              <Icon name="share" size={20} color={Colors.white} />
            </AnimatedPressable>
            <AnimatedPressable
              style={styles.roundBtn}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              onPress={onToggleSave}
              accessibilityLabel="Save event"
            >
              <Icon
                name="heart"
                size={20}
                color={isSaved ? '#FB7185' : Colors.white}
                fill={isSaved ? '#FB7185' : 'none'}
              />
            </AnimatedPressable>
          </View>
        </View>

        {/* Overlapping Main Info Card */}
        <View style={[styles.dcard, { padding: hPad }]}>
          <View style={styles.dm}>
            <View style={styles.dmItem}>
              <Ionicons
                name={e.mode === 'Online' ? 'globe-outline' : 'location-outline'}
                size={15}
                color="#6B7280"
              />
              <Text style={styles.dmText}>{e.mode}</Text>
            </View>
            <View style={styles.dmItem}>
              <Ionicons name={TYPE_ICONS[e.type]} size={15} color="#6B7280" />
              <Text style={styles.dmText}>{e.type}</Text>
            </View>
          </View>

          <Text
            style={[
              styles.title,
              isCompact && { fontSize: 22, lineHeight: 28 },
            ]}
          >
            {e.title}
          </Text>

          <View style={styles.dorg}>
            <Text style={styles.dorgText}>{e.org}</Text>
          </View>

          {/* Simple Clean 2x2 Info Grid */}
          <View style={styles.ginfo}>
            {infoItems.map((item) => (
              <View key={item.label} style={[styles.gi, { width: giWidth }]}>
                <View style={styles.giIconSimple}>
                  <Ionicons name={item.icon} size={18} color="#4B5563" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.giLabel}>{item.label}</Text>
                  <Text style={styles.giVal} numberOfLines={1}>
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Simple Neutral Tag Capsules */}
          <View style={styles.tags2}>
            <View style={styles.tg2}>
              <Text style={styles.tg2Text}>Everyone can apply</Text>
            </View>
            <View style={styles.tg2}>
              <Text style={styles.tg2Text}>{e.cat}</Text>
            </View>
          </View>

          {/* Team Creation & Registration Status Widget (Canva Screen 5) */}
          <View style={styles.teamStatusWidget}>
            <View style={styles.teamWidgetTop}>
              <View style={styles.daysLeftBadge}>
                <Text style={styles.daysLeftText}>{e.days} Days Left</Text>
              </View>
              <View style={styles.teamActionPills}>
                {e.max > 1 && (
                  <Pressable
                    onPress={() => setTeamModalOpen(true)}
                    style={styles.teamWidgetBtn}
                  >
                    <Ionicons
                      name="people-outline"
                      size={14}
                      color={PURPLE_CTA}
                    />
                    <Text style={styles.teamWidgetBtnText}>
                      {isRegistered ? 'Manage Team' : 'Create Team'}
                    </Text>
                  </Pressable>
                )}
                <Pressable
                  onPress={() => setQuizModalOpen(true)}
                  style={styles.teamWidgetBtn}
                >
                  <Ionicons
                    name="clipboard-outline"
                    size={14}
                    color={PURPLE_CTA}
                  />
                  <Text style={styles.teamWidgetBtnText}>Take Assessment</Text>
                </Pressable>
              </View>
            </View>

            {isRegistered && (
              <View style={styles.registeredTeamInfo}>
                <Text style={styles.regTeamTitle}>
                  Registered as team · {teamName}
                </Text>
                <Text style={styles.regTeamSub}>
                  Leader: aloks92440@gmail.com · 1/{e.max} members
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Sticky Section Tabs + Roadmap Track Line */}
        <View style={styles.dtabsWrap}>
          <ScrollView
            ref={tabsScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.dtabs, { paddingHorizontal: hPad }]}
          >
            {SECTION_TABS.map((t) => {
              const active = activeTab === t.key;
              return (
                <Pressable
                  key={t.key}
                  onLayout={(ev) => {
                    tabLayouts.current[t.key] = {
                      x: ev.nativeEvent.layout.x,
                      width: ev.nativeEvent.layout.width,
                    };
                  }}
                  onPress={() => scrollToSection(t.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={({ pressed }) => [
                    styles.tabChip,
                    active && styles.tabChipActive,
                    pressed && { opacity: 0.85 },
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <Text
                    style={[
                      styles.tabChipText,
                      active && styles.tabChipTextActive,
                    ]}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Horizontal Roadmap Line Below Section Pills */}
          <View style={styles.roadmapLineTrack}>
            <View
              style={[
                styles.roadmapLineFill,
                { width: `${roadmapProgressPct}%` },
              ]}
            />
          </View>
        </View>

        {/* Stages and Timelines (Roadmap Connector) */}
        <View
          style={[styles.dsec, { paddingHorizontal: hPad }]}
          onLayout={(ev) => {
            sectionOffsets.current.tl = ev.nativeEvent.layout.y;
          }}
        >
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>Stages and Timelines</Text>
          </View>

          {stages.map((s, idx) => {
            const isLast = idx === stages.length - 1;
            return (
              <View key={idx} style={styles.stg}>
                <View style={styles.dtCol}>
                  <View style={styles.dt}>
                    <View style={styles.dtHead}>
                      <Text style={styles.dtMonth}>{s.month}</Text>
                    </View>
                    <Text style={styles.dtDay}>{s.day}</Text>
                  </View>
                  {!isLast && <View style={styles.stageLine} />}
                </View>
                <View style={[styles.sc, !isLast && { marginBottom: 12 }]}>
                  <Text style={styles.scTitle}>{s.title}</Text>
                  <Text style={styles.scDesc}>{s.desc}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Details */}
        <View
          style={[styles.dsec, { paddingHorizontal: hPad }]}
          onLayout={(ev) => {
            sectionOffsets.current.det = ev.nativeEvent.layout.y;
          }}
        >
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>Details</Text>
          </View>

          <Text style={styles.ab}>
            Join {e.title}, organised by {e.org}. {e.tag} Open to students across
            colleges on Stulo.
          </Text>

          <Text style={styles.subHead}>Eligibility</Text>
          {[
            'Everyone can apply, students of any college',
            `Team size: ${formatTeamSize(e)}`,
            `Mode: ${e.mode}${e.venue ? ` · ${e.venue}` : ''}`,
          ].map((line, i) => (
            <View key={i} style={styles.dlRow}>
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color="#4B5563"
              />
              <Text style={styles.dlText}>{line}</Text>
            </View>
          ))}

          <Text style={styles.subHead}>Rules</Text>
          {[
            'Registration on Stulo is mandatory',
            e.mode === 'Online'
              ? 'A stable internet connection is required'
              : 'Carry your college ID to the venue',
            'The organisers’ decision is final',
          ].map((line, i) => (
            <View key={i} style={styles.dlRow}>
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color="#4B5563"
              />
              <Text style={styles.dlText}>{line}</Text>
            </View>
          ))}
        </View>

        {/* Upgraded Prizes Section */}
        <View
          style={[styles.dsec, { paddingHorizontal: hPad }]}
          onLayout={(ev) => {
            sectionOffsets.current.pz = ev.nativeEvent.layout.y;
          }}
        >
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>Prizes & Rewards</Text>
          </View>

          {e.prize > 0 ? (
            <View style={{ gap: 10 }}>
              {/* Total Prize Pool Hero Banner */}
              <LinearGradient
                colors={[Colors.heroTop, Colors.heroMid]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.prizeHero}
              >
                <View style={styles.prizeHeroIcon}>
                  <Ionicons name="trophy-outline" size={22} color="#FDE68A" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.prizeHeroLabel}>TOTAL PRIZE POOL</Text>
                  <Text style={styles.prizeHeroAmount}>
                    {formatInr(e.prize)}
                  </Text>
                </View>
                <View style={styles.prizeHeroBadge}>
                  <Text style={styles.prizeHeroBadgeText}>+ Certificates</Text>
                </View>
              </LinearGradient>

              {/* 1st Place Featured Tier Card */}
              <View style={styles.prizeWinnerCard}>
                <View style={[styles.prizeRankIcon, styles.prizeRankGold]}>
                  <Ionicons name="trophy" size={18} color="#B45309" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={styles.prizeTierTop}>
                    <Text style={styles.prizeTierTitle}>Winner · 1st Place</Text>
                    <Text style={styles.prizeTierVal}>{formatInr(p1)}</Text>
                  </View>
                  <Text style={styles.prizeTierSub}>
                    Cash prize, Winner Trophy & Verified Certificate
                  </Text>
                </View>
              </View>

              {/* 2nd & 3rd Runner-up Row */}
              <View style={styles.prizeSubRow}>
                <View style={styles.prizeRunnerCard}>
                  <View style={styles.prizeRunnerHead}>
                    <View
                      style={[styles.prizeSmallBadge, styles.prizeRankSilver]}
                    >
                      <Text style={styles.prizeSmallBadgeText}>2nd</Text>
                    </View>
                    <Text style={styles.prizeRunnerLabel}>Runner-Up</Text>
                  </View>
                  <Text style={styles.prizeRunnerVal}>{formatInr(p2)}</Text>
                  <Text style={styles.prizeRunnerSub}>Cash + Certificate</Text>
                </View>

                <View style={styles.prizeRunnerCard}>
                  <View style={styles.prizeRunnerHead}>
                    <View
                      style={[styles.prizeSmallBadge, styles.prizeRankBronze]}
                    >
                      <Text style={styles.prizeSmallBadgeText}>3rd</Text>
                    </View>
                    <Text style={styles.prizeRunnerLabel}>2nd Runner-Up</Text>
                  </View>
                  <Text style={styles.prizeRunnerVal}>{formatInr(p3)}</Text>
                  <Text style={styles.prizeRunnerSub}>Cash + Swag Kit</Text>
                </View>
              </View>

              {/* Participation Certificate Strip */}
              <View style={styles.certStrip}>
                <Ionicons
                  name="ribbon-outline"
                  size={17}
                  color={PURPLE_CTA}
                />
                <Text style={styles.certStripText}>
                  Participation certificate for all eligible submissions
                </Text>
              </View>
            </View>
          ) : (
            <View style={{ gap: 10 }}>
              <View style={styles.prizeWinnerCard}>
                <View style={styles.giIconSimple}>
                  <Ionicons name="ribbon-outline" size={20} color={PURPLE_CTA} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.prizeTierTitle}>
                    Certificates & Campus Aura
                  </Text>
                  <Text style={styles.prizeTierSub}>
                    Every participant receives a verified Stulo certificate and
                    campus aura points.
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* FAQs */}
        <View
          style={[styles.dsec, { paddingHorizontal: hPad }]}
          onLayout={(ev) => {
            sectionOffsets.current.faq = ev.nativeEvent.layout.y;
          }}
        >
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>FAQs</Text>
          </View>

          {faqs.map((f, idx) => {
            const open = !!openFaq[idx];
            return (
              <View key={idx} style={styles.fq}>
                <Pressable
                  style={styles.fqBtn}
                  onPress={() =>
                    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                >
                  <Text style={styles.fqQ}>{f[0]}</Text>
                  <View
                    style={{
                      transform: [{ rotate: open ? '180deg' : '0deg' }],
                    }}
                  >
                    <Icon name="chev" size={18} color={Colors.grey} />
                  </View>
                </Pressable>
                {open && <Text style={styles.fqA}>{f[1]}</Text>}
              </View>
            );
          })}
        </View>

        {/* Contact the Organisers */}
        <View style={[styles.dsec, { paddingHorizontal: hPad }]}>
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>Contact the Organisers</Text>
          </View>

          <View style={styles.orgc}>
            <OrgAvatar org={e.org} index={e.id} size={44} fontSize={16} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.orgcTitle} numberOfLines={1}>
                {e.org}
              </Text>
              <Text style={styles.orgcRole}>Event Host</Text>
              <Text style={styles.orgcContact} numberOfLines={2}>
                connect@{e.org.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'stulo'}.in · +91 98260 11220
              </Text>
            </View>
            <View style={styles.contactActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.contactCircleBtn,
                  pressed && { opacity: 0.85 },
                ]}
                accessibilityLabel="Call organiser"
                onPress={() => {
                  const phone = '+919826011220';
                  Linking.openURL(`tel:${phone}`).catch(() => {});
                  onToast('Calling +91 98260 11220');
                }}
              >
                <Ionicons name="call-outline" size={18} color={Colors.white} />
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.contactCircleBtn,
                  pressed && { opacity: 0.85 },
                ]}
                accessibilityLabel="Email organiser"
                onPress={() => {
                  const slug =
                    e.org.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) ||
                    'stulo';
                  const email = `connect@${slug}.in`;
                  Linking.openURL(`mailto:${email}`).catch(() => {});
                  onToast(`Email: ${email}`);
                }}
              >
                <Ionicons name="mail-outline" size={18} color={Colors.white} />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Register Bar */}
      <View
        style={[
          styles.dbar,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.feeVal}>{e.fee ? formatInr(e.fee) : 'Free'}</Text>
          <Text style={styles.feeSub}>{e.days} days left to register</Text>
        </View>
        <BrandButton
          label={isRegistered ? 'Registered ✓' : 'Register'}
          variant={isRegistered ? 'done' : 'primary'}
          height={46}
          style={{ flex: 1, maxWidth: 210 }}
          onPress={onRegister}
        />
      </View>

      <CreateTeamModal
        visible={teamModalOpen}
        eventTitle={e.title}
        maxMembers={Math.max(e.max, 2)}
        onClose={() => setTeamModalOpen(false)}
        onConfirmTeam={(nextName) => setTeamName(nextName)}
        onToast={onToast}
      />

      <CandidateQuizModal
        visible={quizModalOpen}
        stage={activeAssessmentStage}
        eventTitle={e.title}
        onClose={() => setQuizModalOpen(false)}
        onSubmitQuiz={() => {
          setQuizModalOpen(false);
          onToast(`Submitted assessment for ${e.title}!`);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  banner: {
    height: 250,
    backgroundColor: Colors.slateDark,
    position: 'relative',
  },
  bannerImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 110,
  },
  dtop: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    gap: 10,
    zIndex: 2,
  },
  roundBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(15,23,42,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dcard: {
    marginTop: -22,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: Colors.white,
    padding: 20,
  },
  dm: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  dmItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dmText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.grey,
  },
  title: {
    fontSize: 25,
    fontFamily: Fonts.displayExtraBold,
    lineHeight: 31,
    marginTop: 12,
    color: Colors.ink,
  },
  dorg: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  dorgText: {
    fontSize: 14,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  ginfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
  gi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 16,
    backgroundColor: Colors.bg,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  giIconSimple: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  giLabel: {
    fontSize: 11,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  giVal: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  tags2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tg2: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
  },
  tg2Text: {
    fontSize: 12,
    color: '#4B5563',
    fontFamily: Fonts.bodyMedium,
  },
  dtabsWrap: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  dtabs: {
    paddingVertical: 10,
    gap: 8,
  },
  tabChip: {
    height: 36,
    paddingHorizontal: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D8DCE6',
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  tabChipActive: {
    borderWidth: 1.5,
    borderColor: '#4532A9',
    backgroundColor: '#F5F3FF',
  },
  tabChipText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  tabChipTextActive: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  roadmapLineTrack: {
    height: 3,
    width: '100%',
    backgroundColor: '#ECE9F6',
  },
  roadmapLineFill: {
    height: '100%',
    backgroundColor: PURPLE_CTA,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  dsec: {
    paddingTop: 24,
  },
  dsecHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  dsecBar: {
    width: 4,
    height: 20,
    borderRadius: 2,
    backgroundColor: Colors.ind,
  },
  dsecTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: DARK_INK,
  },
  stg: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'stretch',
  },
  dtCol: {
    alignItems: 'center',
  },
  stageLine: {
    width: 2,
    flex: 1,
    minHeight: 14,
    backgroundColor: '#DDD6FE',
    marginVertical: 4,
    borderRadius: 1,
  },
  dt: {
    width: 44,
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.slateMid,
    backgroundColor: Colors.white,
    overflow: 'hidden',
    alignItems: 'center',
  },
  dtHead: {
    width: '100%',
    backgroundColor: Colors.slateMid,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dtMonth: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
  dtDay: {
    fontSize: 17,
    lineHeight: 30,
    fontWeight: '700',
    color: Colors.ink,
  },
  sc: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 16,
    padding: 14,
    backgroundColor: Colors.white,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  scTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.ink,
    marginBottom: 4,
  },
  scDesc: {
    fontSize: 13,
    color: Colors.grey,
    lineHeight: 20,
  },
  ab: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.grey,
  },
  subHead: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.ink,
    marginTop: 16,
    marginBottom: 10,
  },
  dlRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  dlText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.grey,
  },
  prizeHero: {
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  prizeHeroIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prizeHeroLabel: {
    fontSize: 10.5,
    fontFamily: Fonts.displayBold,
    color: '#D8CCFF',
    letterSpacing: 0.8,
  },
  prizeHeroAmount: {
    fontSize: 23,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
    marginTop: 1,
  },
  prizeHeroBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  prizeHeroBadgeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.white,
  },
  prizeWinnerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    padding: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5DFEF',
  },
  prizeRankIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prizeRankGold: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  prizeTierTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  prizeTierTitle: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  prizeTierVal: {
    fontSize: 17,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
  },
  prizeTierSub: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 3,
    lineHeight: 18,
  },
  prizeSubRow: {
    flexDirection: 'row',
    gap: 10,
  },
  prizeRunnerCard: {
    flex: 1,
    borderRadius: 16,
    padding: 13,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5DFEF',
  },
  prizeRunnerHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 8,
  },
  prizeSmallBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  prizeRankSilver: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  prizeRankBronze: {
    backgroundColor: '#FFEDD5',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  prizeSmallBadgeText: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: '#334155',
  },
  prizeRunnerLabel: {
    fontSize: 12.5,
    fontFamily: Fonts.bodySemiBold,
    color: '#4B5563',
  },
  prizeRunnerVal: {
    fontSize: 17,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  prizeRunnerSub: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 3,
  },
  certStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: '#F8F7FC',
    borderWidth: 1,
    borderColor: '#EAE7F2',
  },
  certStripText: {
    flex: 1,
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  orgc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 18,
    padding: 14,
    backgroundColor: Colors.white,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  orgcTitle: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  orgcRole: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
    marginTop: 2,
  },
  orgcContact: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 3,
    lineHeight: 17,
  },
  contactActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fq: {
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 16,
    marginBottom: 10,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  fqBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 16,
    minHeight: 50,
  },
  fqQ: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
  },
  fqA: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    fontSize: 13,
    color: Colors.grey,
    lineHeight: 20,
  },
  dbar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopWidth: 1,
    borderTopColor: Colors.line,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  feeVal: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
  },
  feeSub: {
    fontSize: 12,
    color: Colors.grey,
  },
  teamStatusWidget: {
    marginTop: 14,
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#F6F4FB',
    borderWidth: 1,
    borderColor: '#E5DFF7',
    gap: 10,
  },
  teamWidgetTop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  daysLeftBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#FEF3C7',
  },
  daysLeftText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: '#92400E',
  },
  teamActionPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  teamWidgetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  teamWidgetBtnText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  registeredTeamInfo: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
  },
  regTeamTitle: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  regTeamSub: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
});
