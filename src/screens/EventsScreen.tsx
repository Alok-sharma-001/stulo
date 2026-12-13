import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { EventShowcaseCard } from '../components/EventShowcaseCard';
import { EventsFilterKey } from '../components/FilterSheets';
import { Icon } from '../components/Icon';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { EVENT_TYPES, EVENTS, TYPE_EMOJIS } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { EventFilters, ScreenName } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

interface EventsScreenProps {
  filters: EventFilters;
  savedEvents: Record<number, boolean>;
  onChangeFilters: (next: EventFilters) => void;
  onOpenFilterSheet: (key: EventsFilterKey) => void;
  onToggleSave: (eventId: number) => void;
  onShare: () => void;
  onNavigate: (screen: ScreenName) => void;
  onOpenEvent: (eventId: number) => void;
}

export function EventsScreen({
  filters,
  savedEvents,
  onChangeFilters,
  onOpenFilterSheet,
  onToggleSave,
  onShare: _onShare,
  onNavigate,
  onOpenEvent,
}: EventsScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad, isCompact, twoColCardWidth } = useResponsiveLayout();

  const activeCount =
    (filters.team ? 1 : 0) + (filters.pay ? 1 : 0) + (filters.cat ? 1 : 0);

  const filtered = useMemo(() => {
    const list = EVENTS.filter((e) => {
      if (filters.type !== 'All' && e.type !== filters.type) return false;
      if (filters.team === 'Solo' && e.max !== 1) return false;
      if (filters.team === '2-3 members' && !(e.min <= 3 && e.max >= 2))
        return false;
      if (filters.team === '4+ members' && e.max < 4) return false;
      if (filters.pay === 'Free' && e.fee > 0) return false;
      if (filters.pay === 'Paid' && e.fee === 0) return false;
      if (filters.cat && e.cat !== filters.cat) return false;
      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'Closing soon') {
      sorted.sort((a, b) => a.days - b.days);
    } else if (filters.sort === 'Highest prize') {
      sorted.sort((a, b) => b.prize - a.prize);
    }
    return sorted;
  }, [filters]);

  const filterPills: { key: 'team' | 'pay' | 'cat' | 'sort'; label: string }[] = [
    { key: 'team', label: 'Team Size' },
    { key: 'pay', label: 'Payment' },
    { key: 'cat', label: 'Categories' },
    { key: 'sort', label: 'Sort By' },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      stickyHeaderIndices={[1]}
      contentContainerStyle={{
        paddingBottom: 116 + insets.bottom,
      }}
    >
      {/* Festive Deep Indigo Header */}
      <LinearGradient
        colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
        locations={[0, 0.45, 1]}
        style={[styles.headerWrap, { paddingTop: insets.top + 16 }]}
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
            <Text style={styles.title}>Events</Text>
            <Text style={styles.subtitle}>
              {filtered.length} {filtered.length === 1 ? 'event' : 'events'} available
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Sticky filter bar */}
      <View style={styles.stk}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tchips}
        >
          {EVENT_TYPES.map((type) => {
            const active = filters.type === type;
            return (
              <AnimatedPressable
                key={type}
                onPress={() => onChangeFilters({ ...filters, type })}
              >
                {active ? (
                  <LinearGradient
                    colors={[Colors.ind, Colors.pur]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.tpill, styles.tpillActive]}
                  >
                    <Text style={styles.emoji}>{TYPE_EMOJIS[type]}</Text>
                    <Text style={[styles.tpillText, styles.tpillTextActive]}>
                      {type}
                    </Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.tpill}>
                    <Text style={styles.emoji}>{TYPE_EMOJIS[type]}</Text>
                    <Text style={styles.tpillText}>{type}</Text>
                  </View>
                )}
              </AnimatedPressable>
            );
          })}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.frow2}
        >
          <AnimatedPressable
            style={[styles.fp, activeCount > 0 && styles.fpActive]}
            onPress={() => onOpenFilterSheet('all')}
          >
            <Icon
              name="sliders"
              size={15}
              color={activeCount > 0 ? Colors.ind : Colors.ink}
            />
            <Text
              style={[styles.fpText, activeCount > 0 && styles.fpTextActive]}
            >
              Filters
            </Text>
            {activeCount > 0 && (
              <View style={styles.fpCount}>
                <Text style={styles.fpCountText}>{activeCount}</Text>
              </View>
            )}
          </AnimatedPressable>

          {filterPills.map((p) => {
            const val = filters[p.key];
            const active = !!val;
            return (
              <AnimatedPressable
                key={p.key}
                style={[styles.fp, active && styles.fpActive]}
                onPress={() => onOpenFilterSheet(p.key)}
              >
                <Text style={[styles.fpText, active && styles.fpTextActive]}>
                  {val || p.label}
                </Text>
                <Icon
                  name="chev"
                  size={15}
                  color={active ? Colors.ind : Colors.grey}
                />
              </AnimatedPressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Events Showcase Grid */}
      <View style={{ marginTop: 16, paddingHorizontal: hPad }}>
        {filtered.length ? (
          <View style={[styles.grid, isCompact && { gap: 10 }]}>
            {filtered.map((e, idx) => (
              <FadeInView key={e.id} delay={idx * 50}>
                <EventShowcaseCard
                  event={e}
                  width={twoColCardWidth}
                  saved={!!savedEvents[e.id]}
                  onPress={onOpenEvent}
                  onToggleSave={onToggleSave}
                />
              </FadeInView>
            ))}
          </View>
        ) : (
          <EmptyState
            compact
            icon="search"
            title="No events found"
            subtitle="Try changing your filters."
            ctaLabel="Clear filters"
            onCtaPress={() =>
              onChangeFilters({
                type: 'All',
                team: '',
                pay: '',
                cat: '',
                sort: '',
              })
            }
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  headerWrap: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingBottom: 10,
    ...Shadows.card,
  },
  pageh: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 8,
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
  stk: {
    backgroundColor: 'rgba(255,255,255,0.97)',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  tchips: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  tpill: {
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  tpillActive: {
    borderColor: 'rgba(176,151,208,0.55)',
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  emoji: {
    fontSize: 16,
  },
  tpillText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.grey,
  },
  tpillTextActive: {
    color: Colors.white,
    fontWeight: '700',
  },
  frow2: {
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 8,
  },
  fp: {
    height: 36,
    paddingHorizontal: 13,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  fpActive: {
    borderColor: Colors.lav,
    backgroundColor: 'rgba(176,151,208,0.16)',
  },
  fpText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.ink,
  },
  fpTextActive: {
    color: Colors.ind,
  },
  fpCount: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.ind,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  fpCountText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    rowGap: 18,
  },
});
