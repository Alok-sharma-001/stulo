import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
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
import {
  COLLEGES,
  EVENT_TYPES,
  FILTER_OPTIONS,
  HOME_CATEGORIES,
} from '../data/mockData';
import { Colors, IconColors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { EventFilters, EventType, HomeFilters, StudentFilters } from '../types';
import { BottomSheet } from './BottomSheet';
import { Icon } from './Icon';
import { AnimatedPressable, BrandButton } from './Motion';

interface ChipGroupProps {
  options: readonly string[];
  value: string;
  onSelect: (val: string) => void;
  toggleable?: boolean;
}

function SheetChipGroup({
  options,
  value,
  onSelect,
  toggleable = false,
}: ChipGroupProps) {
  return (
    <View style={styles.chipGrid}>
      {options.map((opt) => {
        const active = value === opt;
        return (
          <AnimatedPressable
            key={opt}
            onPress={() => onSelect(toggleable && active ? '' : opt)}
          >
            {active ? (
              <LinearGradient
                colors={[Colors.ind, Colors.pur]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.chip, styles.chipActive]}
              >
                <Text style={[styles.chipText, styles.chipTextActive]}>
                  {opt}
                </Text>
              </LinearGradient>
            ) : (
              <View style={styles.chip}>
                <Text style={styles.chipText}>{opt}</Text>
              </View>
            )}
          </AnimatedPressable>
        );
      })}
    </View>
  );
}

/* Home Filter Sheet */
interface HomeFilterSheetProps {
  visible: boolean;
  filters: HomeFilters;
  onChange: (next: HomeFilters) => void;
  onClose: () => void;
}

export function HomeFilterSheet({
  visible,
  filters,
  onChange,
  onClose,
}: HomeFilterSheetProps) {
  return (
    <BottomSheet visible={visible} title="Filter Events" onClose={onClose}>
      <Text style={styles.sectionLabel}>LOCATION</Text>
      <SheetChipGroup
        options={['All Colleges', 'Around Me', 'Test Campus']}
        value={filters.location}
        onSelect={(location) => onChange({ ...filters, location })}
      />

      <Text style={styles.sectionLabel}>CATEGORY</Text>
      <SheetChipGroup
        options={HOME_CATEGORIES}
        value={filters.category}
        onSelect={(category) => onChange({ ...filters, category })}
      />

      <Text style={styles.sectionLabel}>STATUS</Text>
      <SheetChipGroup
        options={['All', 'Upcoming', 'Ongoing', 'Completed']}
        value={filters.status}
        onSelect={(status) => onChange({ ...filters, status })}
      />

      <Text style={styles.note}>
        Filters combine: an event must match all of them.
      </Text>
      <BrandButton
        label="Apply Filters"
        onPress={onClose}
        height={48}
        style={{ marginTop: 12 }}
      />
    </BottomSheet>
  );
}

/* College Picker Sheet (Tickets) */
interface CollegeSheetProps {
  visible: boolean;
  selected: string;
  onSelect: (college: string) => void;
  onClose: () => void;
}

export function CollegeSheet({
  visible,
  selected,
  onSelect,
  onClose,
}: CollegeSheetProps) {
  return (
    <BottomSheet visible={visible} title="Choose college" onClose={onClose}>
      <View style={{ marginTop: 8 }}>
        {COLLEGES.map((c) => {
          const active = c === selected;
          return (
            <Pressable
              key={c}
              style={styles.colRow}
              onPress={() => {
                onSelect(c);
                onClose();
              }}
            >
              <Icon
                name="pin"
                size={18}
                color={active ? IconColors.coral : Colors.grey}
              />
              <Text style={[styles.colText, active && styles.colTextActive]}>
                {c}
              </Text>
              {active && (
                <View style={styles.colCheck}>
                  <Icon name="check" size={18} color={IconColors.green} />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </BottomSheet>
  );
}

/* Student Filter Sheet (Community) */
interface StudentFilterSheetProps {
  visible: boolean;
  filters: StudentFilters;
  onChange: (next: StudentFilters) => void;
  onClose: () => void;
}

export function StudentFilterSheet({
  visible,
  filters,
  onChange,
  onClose,
}: StudentFilterSheetProps) {
  return (
    <BottomSheet visible={visible} title="Filter students" onClose={onClose}>
      <Text style={styles.sectionLabel}>COLLEGE</Text>
      <SheetChipGroup
        options={['All Colleges', 'Test Campus', 'Vikrant University']}
        value={filters.college}
        onSelect={(college) => onChange({ ...filters, college })}
      />

      <Text style={styles.sectionLabel}>BRANCH</Text>
      <SheetChipGroup
        options={['Any', 'CSE', 'ECE', 'Mechanical', 'Civil', 'B.Sc']}
        value={filters.branch}
        onSelect={(branch) => onChange({ ...filters, branch })}
      />

      <Text style={styles.sectionLabel}>YEAR</Text>
      <SheetChipGroup
        options={['Any', '1st', '2nd', '3rd', '4th']}
        value={filters.year}
        onSelect={(year) => onChange({ ...filters, year })}
      />

      <BrandButton
        label="Show students"
        onPress={onClose}
        height={48}
        style={{ marginTop: 22 }}
      />
    </BottomSheet>
  );
}

/* Events Filter Sheet (Split-Pane All Filters Matching Reference) */
export type EventsFilterKey = 'all' | 'team' | 'pay' | 'cat' | 'sort';

type FilterTabId =
  | 'quick'
  | 'status'
  | 'type'
  | 'pay'
  | 'team'
  | 'mode'
  | 'cat'
  | 'sort';

interface FilterCategoryTab {
  id: FilterTabId;
  label: string;
  heading: string;
}

const ALL_FILTER_TABS: FilterCategoryTab[] = [
  { id: 'quick', label: 'Quick Filters', heading: 'Quick filters' },
  { id: 'status', label: 'Status', heading: 'Registration status' },
  { id: 'type', label: 'Event Type', heading: 'Event type' },
  { id: 'pay', label: 'Payment', heading: 'Payment' },
  { id: 'team', label: 'Team Size', heading: 'Team size' },
  { id: 'mode', label: 'Locations', heading: 'Event mode' },
  { id: 'cat', label: 'Categories', heading: 'Categories' },
  { id: 'sort', label: 'Sort By', heading: 'Sort by' },
];

const INITIAL_TAB_BY_KEY: Record<EventsFilterKey, FilterTabId> = {
  all: 'quick',
  team: 'team',
  pay: 'pay',
  cat: 'cat',
  sort: 'sort',
};

interface QuickOption {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  isSelected: (f: EventFilters) => boolean;
  onToggle: (f: EventFilters) => EventFilters;
}

const QUICK_FILTER_OPTIONS: QuickOption[] = [
  {
    label: 'Open to all',
    icon: 'enter-outline',
    isSelected: (f) => f.status === 'Open to all',
    onToggle: (f) => ({
      ...f,
      status: f.status === 'Open to all' ? '' : 'Open to all',
    }),
  },
  {
    label: 'Free Entry',
    icon: 'pricetag-outline',
    isSelected: (f) => f.pay === 'Free',
    onToggle: (f) => ({ ...f, pay: f.pay === 'Free' ? '' : 'Free' }),
  },
  {
    label: 'Closing Soon',
    icon: 'time-outline',
    isSelected: (f) => f.sort === 'Closing soon',
    onToggle: (f) => ({
      ...f,
      sort: f.sort === 'Closing soon' ? '' : 'Closing soon',
    }),
  },
  {
    label: 'Offline',
    icon: 'location-outline',
    isSelected: (f) => f.mode === 'Offline',
    onToggle: (f) => ({ ...f, mode: f.mode === 'Offline' ? '' : 'Offline' }),
  },
  {
    label: 'Online',
    icon: 'globe-outline',
    isSelected: (f) => f.mode === 'Online',
    onToggle: (f) => ({ ...f, mode: f.mode === 'Online' ? '' : 'Online' }),
  },
  {
    label: 'Solo Eligible',
    icon: 'person-outline',
    isSelected: (f) => f.team === 'Solo',
    onToggle: (f) => ({ ...f, team: f.team === 'Solo' ? '' : 'Solo' }),
  },
];

interface OptionPillProps {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
}

function SplitOptionPill({ label, icon, selected, onPress }: OptionPillProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.splitPill,
        selected && styles.splitPillActive,
        pressed && { opacity: 0.85 },
        Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={15}
          color={selected ? '#3B198C' : '#374151'}
        />
      ) : null}
      <Text
        style={[styles.splitPillText, selected && styles.splitPillTextActive]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

interface EventsFilterSheetProps {
  visible: boolean;
  filterKey: EventsFilterKey;
  filters: EventFilters;
  onChange: (next: EventFilters) => void;
  onClose: () => void;
}

export function EventsFilterSheet({
  visible,
  filterKey,
  filters,
  onChange,
  onClose,
}: EventsFilterSheetProps) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<FilterTabId>(
    INITIAL_TAB_BY_KEY[filterKey]
  );
  const translateY = useRef(new Animated.Value(420)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setActiveTab(INITIAL_TAB_BY_KEY[filterKey]);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          damping: 25,
          stiffness: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      translateY.setValue(420);
      opacity.setValue(0);
    }
  }, [visible, filterKey, opacity, translateY]);

  const getTabCount = (id: FilterTabId): number => {
    switch (id) {
      case 'status':
        return filters.status ? 1 : 0;
      case 'type':
        return filters.type !== 'All' ? 1 : 0;
      case 'pay':
        return filters.pay ? 1 : 0;
      case 'team':
        return filters.team ? 1 : 0;
      case 'mode':
        return filters.mode ? 1 : 0;
      case 'cat':
        return filters.cat ? 1 : 0;
      case 'sort':
        return filters.sort ? 1 : 0;
      default:
        return 0;
    }
  };

  const handleClearAll = () => {
    onChange({
      type: 'All',
      team: '',
      pay: '',
      cat: '',
      sort: '',
      mode: '',
      status: '',
    });
  };

  const currentTab =
    ALL_FILTER_TABS.find((t) => t.id === activeTab) ?? ALL_FILTER_TABS[0];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.splitRoot}>
        <Animated.View style={[styles.splitBackdrop, { opacity }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View
          style={[
            styles.splitSheet,
            { transform: [{ translateY }] },
          ]}
        >
          {/* Sheet Header */}
          <View style={styles.splitHeader}>
            <Text style={styles.splitTitle}>All Filters</Text>
            <Pressable
              onPress={onClose}
              style={styles.splitCloseBtn}
              accessibilityLabel="Close filters"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close" size={22} color="#1F2937" />
            </Pressable>
          </View>

          {/* Two-Column Split Body */}
          <View style={styles.splitBody}>
            {/* Left Category Sidebar */}
            <ScrollView
              style={styles.leftRail}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingVertical: 6 }}
            >
              {ALL_FILTER_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                const count = getTabCount(tab.id);
                return (
                  <Pressable
                    key={tab.id}
                    onPress={() => setActiveTab(tab.id)}
                    style={[
                      styles.leftTab,
                      selected && styles.leftTabActive,
                      Platform.OS === 'web' &&
                        ({ outlineStyle: 'none' } as ViewStyle),
                    ]}
                  >
                    {selected && <View style={styles.leftTabAccent} />}
                    <Text
                      style={[
                        styles.leftTabText,
                        selected && styles.leftTabTextActive,
                      ]}
                      numberOfLines={1}
                    >
                      {tab.label}
                    </Text>
                    {count > 0 && (
                      <View style={styles.leftCountBadge}>
                        <Text style={styles.leftCountText}>{count}</Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Right Filter Options Pane */}
            <ScrollView
              style={styles.rightPane}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.rightPaneInner}
            >
              <Text style={styles.rightHeading}>{currentTab.heading}</Text>
              <View style={styles.splitPillWrap}>
                {activeTab === 'quick' &&
                  QUICK_FILTER_OPTIONS.map((opt) => (
                    <SplitOptionPill
                      key={opt.label}
                      label={opt.label}
                      icon={opt.icon}
                      selected={opt.isSelected(filters)}
                      onPress={() => onChange(opt.onToggle(filters))}
                    />
                  ))}

                {activeTab === 'status' &&
                  (['Open to all', 'Closing soon'] as const).map((st) => (
                    <SplitOptionPill
                      key={st}
                      label={st}
                      icon={st === 'Open to all' ? 'enter-outline' : 'time-outline'}
                      selected={filters.status === st}
                      onPress={() =>
                        onChange({
                          ...filters,
                          status: filters.status === st ? '' : st,
                        })
                      }
                    />
                  ))}

                {activeTab === 'type' &&
                  EVENT_TYPES.map((tp: 'All' | EventType) => (
                    <SplitOptionPill
                      key={tp}
                      label={tp}
                      selected={filters.type === tp}
                      onPress={() => onChange({ ...filters, type: tp })}
                    />
                  ))}

                {activeTab === 'pay' &&
                  FILTER_OPTIONS.pay.map((p) => (
                    <SplitOptionPill
                      key={p}
                      label={p}
                      icon={p === 'Free' ? 'pricetag-outline' : 'card-outline'}
                      selected={filters.pay === p}
                      onPress={() =>
                        onChange({
                          ...filters,
                          pay: filters.pay === p ? '' : p,
                        })
                      }
                    />
                  ))}

                {activeTab === 'team' &&
                  FILTER_OPTIONS.team.map((tm) => (
                    <SplitOptionPill
                      key={tm}
                      label={tm}
                      icon="people-outline"
                      selected={filters.team === tm}
                      onPress={() =>
                        onChange({
                          ...filters,
                          team: filters.team === tm ? '' : tm,
                        })
                      }
                    />
                  ))}

                {activeTab === 'mode' &&
                  (['Offline', 'Online'] as const).map((md) => (
                    <SplitOptionPill
                      key={md}
                      label={md}
                      icon={md === 'Offline' ? 'location-outline' : 'globe-outline'}
                      selected={filters.mode === md}
                      onPress={() =>
                        onChange({
                          ...filters,
                          mode: filters.mode === md ? '' : md,
                        })
                      }
                    />
                  ))}

                {activeTab === 'cat' &&
                  FILTER_OPTIONS.cat.map((ct) => (
                    <SplitOptionPill
                      key={ct}
                      label={ct}
                      selected={filters.cat === ct}
                      onPress={() =>
                        onChange({
                          ...filters,
                          cat: filters.cat === ct ? '' : ct,
                        })
                      }
                    />
                  ))}

                {activeTab === 'sort' &&
                  FILTER_OPTIONS.sort.map((sr) => (
                    <SplitOptionPill
                      key={sr}
                      label={sr}
                      icon="swap-vertical-outline"
                      selected={filters.sort === sr}
                      onPress={() =>
                        onChange({
                          ...filters,
                          sort: filters.sort === sr ? '' : sr,
                        })
                      }
                    />
                  ))}
              </View>
            </ScrollView>
          </View>

          {/* Bottom Footer Bar */}
          <View
            style={[
              styles.splitFooter,
              { paddingBottom: Math.max(insets.bottom, 16) },
            ]}
          >
            <Pressable
              onPress={handleClearAll}
              style={styles.clearAllBtn}
              hitSlop={{ top: 8, bottom: 8, left: 10, right: 10 }}
            >
              <Text style={styles.clearAllText}>Clear All</Text>
            </Pressable>

            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.showResultBtn,
                pressed && { opacity: 0.9 },
              ]}
            >
              <Text style={styles.showResultText}>Show Result</Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

/* Edit About Sheet (Profile) */
interface EditAboutSheetProps {
  visible: boolean;
  about: string;
  onSave: (next: string) => void;
  onClose: () => void;
}

export function EditAboutSheet({
  visible,
  about,
  onSave,
  onClose,
}: EditAboutSheetProps) {
  const [draft, setDraft] = useState(about);

  useEffect(() => {
    if (visible) setDraft(about);
  }, [visible, about]);

  return (
    <BottomSheet visible={visible} title="Edit About Me" onClose={onClose}>
      <Text style={styles.sectionLabel}>BIO</Text>
      <TextInput
        style={styles.bioInput}
        value={draft}
        onChangeText={setDraft}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        placeholder="Tell campus peers about yourself..."
        placeholderTextColor={Colors.grey}
      />
      <BrandButton
        label="Save Changes"
        onPress={() => {
          const trimmed = draft.trim();
          if (trimmed) onSave(trimmed);
          onClose();
        }}
        height={48}
        style={{ marginTop: 14 }}
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: 12,
    letterSpacing: 0.9,
    color: Colors.grey,
    fontWeight: '600',
    marginTop: 18,
    marginBottom: 10,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: 'rgba(176,151,208,0.55)',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
  },
  chipTextActive: {
    color: Colors.white,
  },
  note: {
    fontSize: 12,
    color: Colors.grey,
    marginTop: 16,
  },
  colRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 52,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  colText: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.ink,
  },
  colTextActive: {
    fontWeight: '700',
    color: Colors.ind,
  },
  colCheck: {
    marginLeft: 'auto',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  bioInput: {
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 16,
    backgroundColor: Colors.soft,
    padding: 14,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.ink,
    minHeight: 110,
  },
  splitRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  splitBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26,18,64,0.45)',
  },
  splitSheet: {
    height: '72%',
    maxHeight: '82%',
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  splitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
    backgroundColor: Colors.white,
  },
  splitTitle: {
    fontSize: 18,
    fontFamily: Fonts.displayBold,
    color: '#131026',
  },
  splitCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splitBody: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.white,
  },
  leftRail: {
    width: '38%',
    maxWidth: 152,
    backgroundColor: Colors.white,
    borderRightWidth: 1,
    borderRightColor: Colors.lineSoft,
  },
  leftTab: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 14,
    gap: 6,
  },
  leftTabActive: {
    backgroundColor: '#F5F3FF',
  },
  leftTabAccent: {
    position: 'absolute',
    left: 0,
    top: 8,
    bottom: 8,
    width: 3,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    backgroundColor: '#3B198C',
  },
  leftTabText: {
    flex: 1,
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: '#374151',
  },
  leftTabTextActive: {
    fontFamily: Fonts.displayBold,
    color: '#131026',
  },
  leftCountBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  leftCountText: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: '#3B198C',
  },
  rightPane: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  rightPaneInner: {
    padding: 16,
  },
  rightHeading: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: '#131026',
    marginBottom: 14,
  },
  splitPillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  splitPill: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  splitPillActive: {
    borderWidth: 1.5,
    borderColor: '#4532A9',
    backgroundColor: '#F5F3FF',
  },
  splitPillText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: '#374151',
  },
  splitPillTextActive: {
    fontFamily: Fonts.displayBold,
    color: '#3B198C',
  },
  splitFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.line,
    backgroundColor: Colors.white,
  },
  clearAllBtn: {
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  clearAllText: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: '#C2410C',
  },
  showResultBtn: {
    height: 46,
    paddingHorizontal: 36,
    borderRadius: 23,
    backgroundColor: '#3B198C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B198C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  showResultText: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
});
