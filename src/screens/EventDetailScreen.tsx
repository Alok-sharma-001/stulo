import React, { useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrgAvatar } from '../components/Avatar';
import { CircleIcon, Icon, IconName } from '../components/Icon';
import { AnimatedPressable, BrandButton } from '../components/Motion';
import {
  EVENTS,
  formatInr,
  formatTeamSize,
  STAGES,
  TYPE_EMOJIS,
} from '../data/mockData';
import { CATEGORY_THEMES, Colors, IconColors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';

interface EventDetailScreenProps {
  eventId: number;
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

export function EventDetailScreen({
  eventId,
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
  const [activeTab, setActiveTab] = useState<SectionKey>('tl');
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({});
  const sectionOffsets = useRef<Record<SectionKey, number>>({
    tl: 0,
    det: 0,
    pz: 0,
    faq: 0,
  });

  const e = EVENTS[eventId] ?? EVENTS[0];
  const stages = STAGES[e.type];
  const catTheme = CATEGORY_THEMES[e.cat] ?? {
    bg: Colors.soft,
    fg: Colors.grey,
  };
  const p1 = Math.round(e.prize * 0.5);
  const p2 = Math.round(e.prize * 0.3);
  const p3 = e.prize - p1 - p2;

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
    icon: IconName;
    label: string;
    value: string;
    bg: string;
  }[] = [
    {
      icon: 'users',
      label: 'Team size',
      value: formatTeamSize(e),
      bg: IconColors.blue,
    },
    {
      icon: 'pin',
      label: e.venue ? 'Venue' : 'Mode',
      value: e.venue || e.mode,
      bg: IconColors.coral,
    },
    {
      icon: 'ticket',
      label: 'Entry',
      value: e.fee ? formatInr(e.fee) : 'Free',
      bg: IconColors.green,
    },
    {
      icon: 'clock',
      label: 'Registration',
      value: `${e.days} days left`,
      bg: IconColors.lavender,
    },
  ];

  const scrollToSection = (key: SectionKey) => {
    setActiveTab(key);
    const y = sectionOffsets.current[key] ?? 0;
    scrollRef.current?.scrollTo({ y: Math.max(0, y - 64), animated: true });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]}
        contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
      >
        {/* Top Banner */}
        <View style={[styles.banner, isCompact && { height: 224 }]}>
          <Image
            source={e.poster}
            fadeDuration={0}
            style={styles.bannerImg}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.52)', 'transparent']}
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

        {/* Overlapping Main Card */}
        <View style={[styles.dcard, { padding: hPad }]}>
          <View style={styles.dm}>
            <View style={styles.dmItem}>
              <Icon name="pin" size={15} color={IconColors.coral} />
              <Text style={styles.dmText}>{e.mode}</Text>
            </View>
            <View style={styles.dmItem}>
              <Text style={{ fontSize: 15 }}>{TYPE_EMOJIS[e.type]}</Text>
              <Text style={styles.dmText}>{e.type}</Text>
            </View>
          </View>

          <Text style={[styles.title, isCompact && { fontSize: 22, lineHeight: 28 }]}>
            {e.title}
          </Text>

          <View style={styles.dorg}>
            <OrgAvatar org={e.org} index={e.id} />
            <Text style={styles.dorgText}>{e.org}</Text>
          </View>

          <View style={styles.ginfo}>
            {infoItems.map((item) => (
              <View key={item.label} style={[styles.gi, { width: giWidth }]}>
                <CircleIcon name={item.icon} bg={item.bg} size={38} iconSize={19} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.giLabel}>{item.label}</Text>
                  <Text style={styles.giVal} numberOfLines={1}>
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.tags2}>
            <View style={styles.tg2}>
              <Text style={styles.tg2Text}>Everyone can apply</Text>
            </View>
            <View style={[styles.tg2, { backgroundColor: catTheme.bg }]}>
              <Text style={[styles.tg2Text, { color: catTheme.fg }]}>
                {e.cat}
              </Text>
            </View>
          </View>
        </View>

        {/* Sticky Section Tabs */}
        <View style={styles.dtabsWrap}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dtabs}
          >
            {SECTION_TABS.map((t) => {
              const active = activeTab === t.key;
              return (
                <AnimatedPressable
                  key={t.key}
                  onPress={() => scrollToSection(t.key)}
                >
                  {active ? (
                    <LinearGradient
                      colors={[Colors.ind, Colors.pur]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[styles.tabChip, styles.tabChipActive]}
                    >
                      <Text
                        style={[styles.tabChipText, styles.tabChipTextActive]}
                      >
                        {t.label}
                      </Text>
                    </LinearGradient>
                  ) : (
                    <View style={styles.tabChip}>
                      <Text style={styles.tabChipText}>{t.label}</Text>
                    </View>
                  )}
                </AnimatedPressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Stages and Timelines */}
        <View
          style={styles.dsec}
          onLayout={(ev) => {
            sectionOffsets.current.tl = ev.nativeEvent.layout.y;
          }}
        >
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>Stages and Timelines</Text>
          </View>

          {stages.map((s, idx) => (
            <View key={idx} style={styles.stg}>
              <View style={styles.dt}>
                <View style={styles.dtHead}>
                  <Text style={styles.dtMonth}>{s.month}</Text>
                </View>
                <Text style={styles.dtDay}>{s.day}</Text>
              </View>
              <View style={styles.sc}>
                <Text style={styles.scTitle}>{s.title}</Text>
                <Text style={styles.scDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Details */}
        <View
          style={styles.dsec}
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
              <Icon name="check" size={18} color={IconColors.green} />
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
              <Icon name="check" size={18} color={IconColors.green} />
              <Text style={styles.dlText}>{line}</Text>
            </View>
          ))}
        </View>

        {/* Prizes */}
        <View
          style={styles.dsec}
          onLayout={(ev) => {
            sectionOffsets.current.pz = ev.nativeEvent.layout.y;
          }}
        >
          <View style={styles.dsecHead}>
            <View style={styles.dsecBar} />
            <Text style={styles.dsecTitle}>Prizes</Text>
          </View>

          {e.prize > 0 ? (
            <View style={styles.pzs}>
              <View style={[styles.pzc, { backgroundColor: '#FEF3C7' }]}>
                <View style={[styles.pzcMedal, { backgroundColor: '#F59E0B' }]}>
                  <Text style={[styles.pzcMedalNum, { color: Colors.white }]}>
                    1
                  </Text>
                </View>
                <Text style={styles.pzcVal}>{formatInr(p1)}</Text>
                <Text style={styles.pzcLab}>Winner</Text>
              </View>
              <View style={[styles.pzc, { backgroundColor: '#F1F5F9' }]}>
                <View style={[styles.pzcMedal, { backgroundColor: '#94A3B8' }]}>
                  <Text style={[styles.pzcMedalNum, { color: Colors.white }]}>
                    2
                  </Text>
                </View>
                <Text style={styles.pzcVal}>{formatInr(p2)}</Text>
                <Text style={styles.pzcLab}>Runner-up</Text>
              </View>
              <View style={[styles.pzc, { backgroundColor: '#FFEDD5' }]}>
                <View style={[styles.pzcMedal, { backgroundColor: '#EA580C' }]}>
                  <Text style={[styles.pzcMedalNum, { color: Colors.white }]}>
                    3
                  </Text>
                </View>
                <Text style={styles.pzcVal}>{formatInr(p3)}</Text>
                <Text style={styles.pzcLab}>Second runner-up</Text>
              </View>
            </View>
          ) : (
            <View style={styles.orgc}>
              <Icon
                name="star"
                size={22}
                color={Colors.auText}
                fill={Colors.hl}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.orgcTitle}>Certificates for all</Text>
                <Text style={styles.orgcSub}>
                  Every participant gets a participation certificate.
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* FAQs */}
        <View
          style={styles.dsec}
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

        {/* Organiser Card */}
        <View style={styles.dsec}>
          <View style={styles.orgc}>
            <OrgAvatar org={e.org} index={e.id} size={42} fontSize={16} />
            <View style={{ flex: 1 }}>
              <Text style={styles.orgcTitle}>{e.org}</Text>
              <Text style={styles.orgcSub}>Organiser</Text>
            </View>
            <BrandButton
              label="View"
              variant="secondary"
              height={36}
              onPress={() => onToast(`${e.org} · Verified campus organiser`)}
            />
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
  giIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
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
    color: Colors.ink,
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
    backgroundColor: Colors.soft,
    justifyContent: 'center',
  },
  tg2Text: {
    fontSize: 12,
    color: Colors.grey,
    fontWeight: '600',
  },
  dtabsWrap: {
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  dtabs: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
  },
  tabChip: {
    height: 36,
    paddingHorizontal: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  tabChipActive: {
    borderColor: 'rgba(176,151,208,0.55)',
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  tabChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.grey,
  },
  tabChipTextActive: {
    color: Colors.white,
    fontWeight: '700',
  },
  dsec: {
    paddingHorizontal: 20,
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
    color: Colors.ink,
  },
  stg: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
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
  pzs: {
    flexDirection: 'row',
    gap: 10,
  },
  pzc: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  pzcMedal: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  pzcMedalNum: {
    fontSize: 15,
    fontWeight: '800',
  },
  pzcVal: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.ink,
  },
  pzcLab: {
    fontSize: 11,
    color: Colors.grey,
    marginTop: 2,
    textAlign: 'center',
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
    fontWeight: '700',
    color: Colors.ink,
  },
  orgcSub: {
    fontSize: 12,
    color: Colors.grey,
    marginTop: 2,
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
});
