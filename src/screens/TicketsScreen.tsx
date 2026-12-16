import React, { useMemo, useState } from 'react';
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
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { ScreenName, TicketItem } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

interface TicketsScreenProps {
  tickets: TicketItem[];
  onNavigate: (screen: ScreenName) => void;
  onOpenEvent: (eventId: number) => void;
}

type RegFilterKey = 'All' | 'Upcoming' | 'Past';

const FILTER_PILLS: {
  key: RegFilterKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: 'All', label: 'All', icon: 'apps-outline' },
  { key: 'Upcoming', label: 'Upcoming', icon: 'calendar-outline' },
  { key: 'Past', label: 'Past', icon: 'time-outline' },
];

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function TicketsScreen({
  tickets,
  onNavigate,
  onOpenEvent,
}: TicketsScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [filter, setFilter] = useState<RegFilterKey>('All');

  const filtered = useMemo(
    () =>
      tickets.filter((t) => {
        if (filter === 'All') return true;
        if (filter === 'Upcoming') return t.upcoming;
        if (filter === 'Past') return !t.upcoming;
        return true;
      }),
    [tickets, filter]
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 116 + insets.bottom,
        }}
      >
        {/* Deep Indigo Top Header */}
        <LinearGradient
          colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
          locations={[0, 0.45, 1]}
          style={[styles.heroZone, { paddingTop: insets.top + 16 }]}
        >
          <View style={[styles.pageh, { paddingHorizontal: hPad }]}>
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
                {filtered.length}{' '}
                {filtered.length === 1 ? 'registration' : 'registrations'}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Clean Icon + Pill Filters Matching Reference (No Around Me Button) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.filterRow,
            { paddingHorizontal: hPad },
          ]}
        >
          {FILTER_PILLS.map((pill) => {
            const active = filter === pill.key;
            return (
              <Pressable
                key={pill.key}
                onPress={() => setFilter(pill.key)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.filterPill,
                  active && styles.filterPillActive,
                  pressed && { opacity: 0.84 },
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
              >
                <View
                  style={[
                    styles.filterIconBadge,
                    active && styles.filterIconBadgeActive,
                  ]}
                >
                  <Ionicons
                    name={pill.icon}
                    size={15}
                    color={active ? PURPLE_CTA : '#1D4ED8'}
                  />
                </View>
                <Text
                  style={[
                    styles.filterPillText,
                    active && styles.filterPillTextActive,
                  ]}
                >
                  {pill.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Registration Cards List */}
        <View style={{ marginTop: 14 }}>
          {filtered.length ? (
            filtered.map((t, idx) => {
              const secondStepLabel = t.secondStepLabel ?? 'Extended Form';
              const secondStepDone = t.secondStepDone ?? false;

              return (
                <FadeInView key={t.id} delay={idx * 55}>
                  <AnimatedPressable
                    style={[
                      styles.tkp,
                      { marginHorizontal: hPad },
                      !t.upcoming && styles.tkpPast,
                    ]}
                    onPress={() => {
                      if (t.eventId !== undefined) onOpenEvent(t.eventId);
                    }}
                  >
                    {/* Top Thumbnail + Event Title, Organizer & Simple Category Capsule */}
                    <View style={styles.top}>
                      <Image
                        source={t.thumb}
                        fadeDuration={0}
                        style={styles.art}
                      />
                      <View style={styles.topMid}>
                        <Text style={styles.tkTitle} numberOfLines={2}>
                          {t.title}
                        </Text>
                        <Text style={styles.orgSub} numberOfLines={1}>
                          {t.org ?? `${t.venue} · ${t.college}`}
                        </Text>
                        <View style={styles.badgeRow}>
                          <View style={styles.tg}>
                            <Text style={styles.tgText}>{t.category}</Text>
                          </View>
                          {!t.upcoming && (
                            <View style={styles.closedPill}>
                              <Text style={styles.closedText}>Closed</Text>
                            </View>
                          )}
                        </View>
                      </View>
                      <Ionicons
                        name="ellipsis-vertical"
                        size={16}
                        color={Colors.grey}
                        style={styles.moreIcon}
                      />
                    </View>

                    {/* Registration Metadata Rows (Reference Style) */}
                    <View style={styles.detailsSection}>
                      <View style={styles.detailRow}>
                        <Ionicons
                          name="time-outline"
                          size={15}
                          color={Colors.grey}
                        />
                        <Text style={styles.detailText} numberOfLines={1}>
                          <Text style={styles.detailKey}>Deadline: </Text>
                          <Text style={styles.detailVal}>
                            {t.deadline ?? t.date}
                          </Text>
                        </Text>
                      </View>

                      <View style={styles.detailRow}>
                        <Ionicons
                          name="calendar-outline"
                          size={15}
                          color={Colors.grey}
                        />
                        <Text style={styles.detailText} numberOfLines={1}>
                          <Text style={styles.detailKey}>Registered on: </Text>
                          <Text style={styles.detailVal}>
                            {t.registeredOn ?? t.date}
                          </Text>
                        </Text>
                      </View>

                      <View style={styles.detailRow}>
                        <Ionicons
                          name="people-outline"
                          size={15}
                          color={Colors.grey}
                        />
                        <Text style={styles.detailText} numberOfLines={2}>
                          <Text style={styles.detailKey}>Registered by: </Text>
                          <Text style={styles.detailVal}>
                            {t.registeredBy ?? 'You (aloks92440@gmail.com)'}
                          </Text>
                        </Text>
                      </View>

                      {t.teamName ? (
                        <View style={styles.teamPill}>
                          <Text style={styles.teamKey}>Team Name:</Text>
                          <Ionicons
                            name="person-add-outline"
                            size={13}
                            color={PURPLE_CTA}
                          />
                          <Text style={styles.teamVal}>{t.teamName}</Text>
                        </View>
                      ) : null}
                    </View>

                    {/* Perforated Lower Progress Footer (No Entry Pass / QR) */}
                    <View style={styles.bot}>
                      <View style={[styles.notch, styles.notchLeft]} />
                      <View style={[styles.notch, styles.notchRight]} />

                      <View style={styles.stepperBlock}>
                        <View style={styles.stepperLineRow}>
                          <View style={styles.stepDotDone}>
                            <Ionicons
                              name="checkmark"
                              size={12}
                              color={Colors.white}
                            />
                          </View>

                          <View style={styles.stepDottedTrack} />

                          {secondStepDone ? (
                            <View style={styles.stepDotDone}>
                              <Ionicons
                                name="checkmark"
                                size={12}
                                color={Colors.white}
                              />
                            </View>
                          ) : (
                            <View style={styles.stepDotPending}>
                              <View style={styles.stepDotPendingCore} />
                            </View>
                          )}
                        </View>

                        <View style={styles.stepperLabelsRow}>
                          <Text style={styles.stepLabel} numberOfLines={1}>
                            Registration Form
                          </Text>
                          <Text style={styles.stepLabel} numberOfLines={1}>
                            {secondStepLabel}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.completedWrap}>
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color={Colors.okAccent}
                        />
                        <Text style={styles.completedText}>Completed</Text>
                      </View>
                    </View>
                  </AnimatedPressable>
                </FadeInView>
              );
            })
          ) : (
            <EmptyState
              icon="cal"
              title="No registrations found"
              subtitle="Switch filters or explore campus events."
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
  filterRow: {
    paddingTop: 16,
    paddingBottom: 4,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterPill: {
    height: 42,
    paddingLeft: 10,
    paddingRight: 15,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    ...Shadows.pill,
  },
  filterPillActive: {
    backgroundColor: '#F5F3FF',
    borderColor: Colors.ind,
  },
  filterIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIconBadgeActive: {
    backgroundColor: PURPLE_SOFT,
  },
  filterPillText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  filterPillTextActive: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  tkp: {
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
    opacity: 0.9,
  },
  top: {
    flexDirection: 'row',
    gap: 13,
    padding: 16,
    paddingBottom: 14,
  },
  art: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: Colors.soft,
  },
  topMid: {
    flex: 1,
    minWidth: 0,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    marginTop: 7,
  },
  tg: {
    alignSelf: 'flex-start',
    height: 22,
    paddingHorizontal: 10,
    borderRadius: 11,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
  },
  tgText: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  closedPill: {
    height: 22,
    paddingHorizontal: 9,
    borderRadius: 11,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
  },
  closedText: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: '#6B7280',
  },
  moreIcon: {
    marginTop: 2,
  },
  tkTitle: {
    fontSize: 16,
    lineHeight: 21,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  orgSub: {
    marginTop: 2,
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  detailsSection: {
    borderTopWidth: 1,
    borderTopColor: Colors.lineSoft,
    marginHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  detailText: {
    flex: 1,
    minWidth: 0,
    fontSize: 12.5,
    lineHeight: 18,
  },
  detailKey: {
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  detailVal: {
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
  },
  teamPill: {
    alignSelf: 'flex-start',
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.soft,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  teamKey: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  teamVal: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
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
    gap: 10,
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
  stepperBlock: {
    flex: 1,
    minWidth: 0,
  },
  stepperLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDotDone: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.okAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDottedTrack: {
    width: 66,
    height: 0,
    borderBottomWidth: 2,
    borderStyle: 'dotted',
    borderColor: '#22C55E',
    marginHorizontal: 4,
  },
  stepDotPending: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotPendingCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#9CA3AF',
  },
  stepperLabelsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 5,
  },
  stepLabel: {
    fontSize: 10.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  completedWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.okAccent,
  },
});
