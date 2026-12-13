import React, { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { CircleIcon, Icon } from '../components/Icon';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { CATEGORY_THEMES, Colors, IconColors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { ScreenName, TicketItem } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

interface TicketsScreenProps {
  tickets: TicketItem[];
  college: string;
  onOpenCollegeSheet: () => void;
  onNavigate: (screen: ScreenName) => void;
  onOpenEvent: (eventId: number) => void;
}

const STATUS_TABS = ['All', 'Upcoming', 'Past'] as const;

export function TicketsScreen({
  tickets,
  college,
  onOpenCollegeSheet,
  onNavigate,
  onOpenEvent,
}: TicketsScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad, contentWidth } = useResponsiveLayout();
  const [status, setStatus] = useState<'All' | 'Upcoming' | 'Past'>('All');

  const filtered = useMemo(
    () =>
      tickets.filter(
        (t) =>
          (college === 'All Colleges' ||
            college === 'Around Me' ||
            t.college === college) &&
          (status === 'All' ||
            (status === 'Upcoming' && t.upcoming) ||
            (status === 'Past' && !t.upcoming))
      ),
    [tickets, college, status]
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 116 + insets.bottom,
        }}
      >
        <LinearGradient
          colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
          locations={[0, 0.45, 1]}
          style={[styles.heroZone, { paddingTop: insets.top + 16 }]}
        >
          <View style={styles.pageh}>
            <AnimatedPressable
              style={styles.backBtn}
              onPress={() => onNavigate('home')}
              accessibilityLabel="Back"
            >
              <Icon name="back" size={22} color={Colors.white} />
            </AnimatedPressable>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>My Registrations</Text>
              <Text style={styles.subtitle}>
                {filtered.length} {filtered.length === 1 ? 'pass' : 'passes'}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={[styles.crow, { paddingHorizontal: hPad }]}>
          <AnimatedPressable
            style={[styles.cpill, { maxWidth: Math.round(contentWidth * 0.44) }]}
            onPress={onOpenCollegeSheet}
          >
            <Icon name="pin" size={14} color={IconColors.coral} />
            <Text style={styles.cpillText} numberOfLines={1}>
              {college}
            </Text>
            <Icon name="chev" size={14} color={IconColors.lavender} />
          </AnimatedPressable>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsContent}
            style={{ flex: 1 }}
          >
            {STATUS_TABS.map((tab) => {
              const active = status === tab;
              return (
                <AnimatedPressable key={tab} onPress={() => setStatus(tab)}>
                  {active ? (
                    <LinearGradient
                      colors={[Colors.ind, Colors.pur]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[styles.chip, styles.chipActive]}
                    >
                      <Text style={[styles.chipText, styles.chipTextActive]}>
                        {tab}
                      </Text>
                    </LinearGradient>
                  ) : (
                    <View style={styles.chip}>
                      <Text style={styles.chipText}>{tab}</Text>
                    </View>
                  )}
                </AnimatedPressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={{ marginTop: 18 }}>
          {filtered.length ? (
            filtered.map((t, idx) => {
              const catTheme = CATEGORY_THEMES[t.category] ?? {
                bg: Colors.indLight,
                fg: Colors.ind,
              };
              return (
                <FadeInView key={t.id} delay={idx * 65}>
                  <AnimatedPressable
                    style={[styles.tkp, !t.upcoming && styles.tkpPast]}
                    onPress={() => {
                      if (t.eventId !== undefined) onOpenEvent(t.eventId);
                    }}
                  >
                    <View style={styles.top}>
                      <Image
                        source={t.thumb}
                        fadeDuration={0}
                        style={styles.art}
                      />
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <View
                          style={[styles.tg, { backgroundColor: catTheme.bg }]}
                        >
                          <Text style={[styles.tgText, { color: catTheme.fg }]}>
                            {t.category}
                          </Text>
                        </View>
                        <Text style={styles.tkTitle}>{t.title}</Text>
                        <View style={styles.metaRow}>
                          <Icon name="cal" size={12} color={IconColors.gold} />
                          <Text style={styles.tkMeta}>{t.date}</Text>
                        </View>
                        <View style={styles.metaRow}>
                          <Icon name="pin" size={12} color={IconColors.coral} />
                          <Text style={styles.tkMeta}>
                            {t.venue} · {t.college}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.bot}>
                      <View style={[styles.notch, styles.notchLeft]} />
                      <View style={[styles.notch, styles.notchRight]} />
                      <View style={styles.passLeft}>
                        <CircleIcon name="qr" bg={IconColors.sky} size={36} iconSize={19} />
                        <View>
                          <Text style={styles.noLabel}>ENTRY PASS</Text>
                          <Text style={styles.noValue}>#{t.ticketNo}</Text>
                        </View>
                      </View>
                      <View
                        style={[
                          styles.okPill,
                          !t.upcoming && { backgroundColor: Colors.soft },
                        ]}
                      >
                        <Icon
                          name="check"
                          size={12}
                          color={t.upcoming ? IconColors.green : Colors.grey}
                        />
                        <Text
                          style={[
                            styles.okText,
                            !t.upcoming && { color: Colors.grey },
                          ]}
                        >
                          {t.upcoming ? 'Confirmed' : 'Attended'}
                        </Text>
                      </View>
                    </View>
                  </AnimatedPressable>
                </FadeInView>
              );
            })
          ) : (
            <EmptyState
              icon="cal"
              title="No tickets yet"
              subtitle="Book events to see your passes here."
              ctaLabel="Explore events"
              onCtaPress={() => onNavigate('home')}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  heroZone: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingBottom: 18,
    ...Shadows.card,
  },
  pageh: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontFamily: Fonts.displayExtraBold,
    lineHeight: 30,
    color: Colors.white,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#D8CCFF',
    marginTop: 2,
  },
  crow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  cpill: {
    height: 38,
    maxWidth: 170,
    paddingHorizontal: 12,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: Colors.lav,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 1,
  },
  cpillText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.ind,
    flexShrink: 1,
  },
  chipsContent: {
    gap: 8,
  },
  chip: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(176,151,208,0.4)',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: 'rgba(176,151,208,0.55)',
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.ind,
  },
  chipTextActive: {
    color: Colors.white,
    fontWeight: '700',
  },
  tkp: {
    marginHorizontal: 20,
    marginBottom: 14,
    borderRadius: 22,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.line,
    overflow: 'hidden',
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  tkpPast: {
    opacity: 0.78,
  },
  top: {
    flexDirection: 'row',
    gap: 14,
    padding: 16,
  },
  art: {
    width: 78,
    height: 78,
    borderRadius: 16,
    backgroundColor: Colors.soft,
  },
  tg: {
    alignSelf: 'flex-start',
    height: 22,
    paddingHorizontal: 10,
    borderRadius: 11,
    justifyContent: 'center',
  },
  tgText: {
    fontSize: 11,
    fontWeight: '700',
  },
  tkTitle: {
    fontSize: 16,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
    marginTop: 6,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  tkMeta: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  bot: {
    position: 'relative',
    borderTopWidth: 1.5,
    borderTopColor: Colors.line,
    borderStyle: 'dashed',
    backgroundColor: '#FAFBFD',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  passLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qrBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(176,151,208,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notch: {
    position: 'absolute',
    top: -9,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.bg,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  notchLeft: {
    left: -10,
  },
  notchRight: {
    right: -10,
  },
  noLabel: {
    fontSize: 9,
    letterSpacing: 0.8,
    color: Colors.grey,
    fontWeight: '600',
  },
  noValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.ink,
    fontVariant: ['tabular-nums'],
  },
  okPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 26,
    paddingHorizontal: 10,
    borderRadius: 13,
    backgroundColor: Colors.lg,
  },
  okText: {
    color: Colors.okText,
    fontSize: 11,
    fontWeight: '700',
  },
});
