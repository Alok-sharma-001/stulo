import React, { useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { EventShowcaseCard } from '../components/EventShowcaseCard';
import { EventsFilterKey } from '../components/FilterSheets';
import { Icon } from '../components/Icon';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { EVENT_TYPES, EVENTS } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { EventFilters, EventItem, EventType, ScreenName } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

const TYPE_ICONS: Record<'All' | EventType, keyof typeof Ionicons.glyphMap> = {
  All: 'apps-outline',
  Hackathon: 'code-slash-outline',
  'Case Competition': 'briefcase-outline',
  Quiz: 'bulb-outline',
  Workshop: 'school-outline',
  Cultural: 'musical-notes-outline',
  Sports: 'trophy-outline',
};

const PURPLE_CTA = '#3B198C';

interface EventsScreenProps {
  events?: EventItem[];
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
  events = EVENTS,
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
  const [search, setSearch] = useState('');

  const activeCount =
    (filters.team ? 1 : 0) +
    (filters.pay ? 1 : 0) +
    (filters.cat ? 1 : 0) +
    (filters.mode ? 1 : 0) +
    (filters.status ? 1 : 0) +
    (filters.sort ? 1 : 0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = events.filter((e) => {
      if (filters.type !== 'All' && e.type !== filters.type) return false;
      if (filters.team === 'Solo' && e.max !== 1) return false;
      if (filters.team === '2-3 members' && !(e.min <= 3 && e.max >= 2))
        return false;
      if (filters.team === '4+ members' && e.max < 4) return false;
      if (filters.pay === 'Free' && e.fee > 0) return false;
      if (filters.pay === 'Paid' && e.fee === 0) return false;
      if (filters.cat && e.cat !== filters.cat) return false;
      if (filters.mode && e.mode !== filters.mode) return false;
      if (filters.status === 'Closing soon' && e.days > 12) return false;
      if (q) {
        const hay = `${e.title} ${e.org} ${e.venue} ${e.type} ${e.cat} ${e.mode}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'Closing soon') {
      sorted.sort((a, b) => a.days - b.days);
    } else if (filters.sort === 'Highest prize') {
      sorted.sort((a, b) => b.prize - a.prize);
    }
    return sorted;
  }, [events, filters, search]);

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
      {/* Festive Deep Indigo Header + Events Search Bar */}
      <LinearGradient
        colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
        locations={[0, 0.45, 1]}
        style={[styles.headerWrap, { paddingTop: insets.top + 16 }]}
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
            <Text style={styles.title}>Events</Text>
            <Text style={styles.subtitle}>
              {filtered.length} {filtered.length === 1 ? 'event' : 'events'} available
            </Text>
          </View>
        </View>

        <View style={[styles.searchRow, { paddingHorizontal: hPad }]}>
          <View style={styles.searchBox}>
            <Icon name="search" size={18} color={Colors.grey} />
            <TextInput
              style={[
                styles.searchInput,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              ]}
              placeholder="Search events, clubs, venues..."
              placeholderTextColor={Colors.grey}
              value={search}
              onChangeText={setSearch}
              returnKeyType="search"
            />
            {search.length > 0 && (
              <Pressable
                onPress={() => setSearch('')}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityLabel="Clear search"
              >
                <Ionicons name="close-circle" size={18} color={Colors.grey} />
              </Pressable>
            )}
          </View>
        </View>
      </LinearGradient>

      {/* Sticky Clean Outline Filter Bar */}
      <View style={styles.stk}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.tchips, { paddingHorizontal: hPad }]}
        >
          {EVENT_TYPES.map((type) => {
            const active = filters.type === type;
            return (
              <Pressable
                key={type}
                onPress={() => onChangeFilters({ ...filters, type })}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.tpill,
                  active && styles.tpillActive,
                  pressed && { opacity: 0.85 },
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
              >
                <View
                  style={[
                    styles.tpillIconBadge,
                    active && styles.tpillIconBadgeActive,
                  ]}
                >
                  <Ionicons
                    name={TYPE_ICONS[type]}
                    size={14}
                    color={active ? PURPLE_CTA : '#4B5563'}
                  />
                </View>
                <Text
                  style={[styles.tpillText, active && styles.tpillTextActive]}
                >
                  {type}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.frow2, { paddingHorizontal: hPad }]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.fp,
              activeCount > 0 && styles.fpActive,
              pressed && { opacity: 0.85 },
              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            ]}
            onPress={() => onOpenFilterSheet('all')}
          >
            <Icon
              name="sliders"
              size={14}
              color={activeCount > 0 ? PURPLE_CTA : '#4B5563'}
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
          </Pressable>

          {filterPills.map((p) => {
            const val = filters[p.key];
            const active = !!val;
            return (
              <Pressable
                key={p.key}
                style={({ pressed }) => [
                  styles.fp,
                  active && styles.fpActive,
                  pressed && { opacity: 0.85 },
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                onPress={() => onOpenFilterSheet(p.key)}
              >
                <Text style={[styles.fpText, active && styles.fpTextActive]}>
                  {val || p.label}
                </Text>
                <Icon
                  name="chev"
                  size={14}
                  color={active ? PURPLE_CTA : '#6B7280'}
                />
              </Pressable>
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
            subtitle="Try changing your search or filters."
            ctaLabel="Clear filters"
            onCtaPress={() => {
              setSearch('');
              onChangeFilters({
                type: 'All',
                team: '',
                pay: '',
                cat: '',
                sort: '',
                mode: '',
                status: '',
              });
            }}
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
    paddingBottom: 14,
    ...Shadows.card,
  },
  pageh: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 10,
  },
  searchRow: {
    marginTop: 2,
  },
  searchBox: {
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 13,
    ...Shadows.pill,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: Colors.ink,
    paddingVertical: 0,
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
    backgroundColor: 'rgba(255,255,255,0.98)',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  tchips: {
    paddingTop: 12,
    gap: 8,
  },
  tpill: {
    height: 38,
    paddingLeft: 8,
    paddingRight: 14,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#D8DCE6',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  tpillActive: {
    borderWidth: 1.5,
    borderColor: '#4532A9',
    backgroundColor: '#F5F3FF',
  },
  tpillIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tpillIconBadgeActive: {
    backgroundColor: '#EDE9FE',
  },
  tpillText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  tpillTextActive: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  frow2: {
    paddingTop: 10,
    gap: 8,
  },
  fp: {
    height: 35,
    paddingHorizontal: 13,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D8DCE6',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  fpActive: {
    borderWidth: 1.5,
    borderColor: '#4532A9',
    backgroundColor: '#F5F3FF',
  },
  fpText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  fpTextActive: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  fpCount: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  fpCountText: {
    color: Colors.white,
    fontSize: 11,
    fontFamily: Fonts.displayBold,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    rowGap: 18,
  },
});
