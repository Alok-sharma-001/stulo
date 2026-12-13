import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLLEGES, FILTER_OPTIONS, HOME_CATEGORIES } from '../data/mockData';
import { Colors, IconColors } from '../theme/colors';
import { EventFilters, HomeFilters, StudentFilters } from '../types';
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

/* Events Filter Sheet */
export type EventsFilterKey = 'all' | 'team' | 'pay' | 'cat' | 'sort';

const FILTER_TITLES: Record<EventsFilterKey, string> = {
  all: 'Filters',
  team: 'Team size',
  pay: 'Payment',
  cat: 'Categories',
  sort: 'Sort by',
};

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
  const keys: ('team' | 'pay' | 'cat' | 'sort')[] =
    filterKey === 'all' ? ['team', 'pay', 'cat'] : [filterKey];

  const labels: Record<'team' | 'pay' | 'cat' | 'sort', string> = {
    team: 'TEAM SIZE',
    pay: 'PAYMENT',
    cat: 'CATEGORIES',
    sort: 'SORT BY',
  };

  const handleClear = () => {
    if (filterKey === 'all') {
      onChange({ ...filters, team: '', pay: '', cat: '' });
    } else {
      onChange({ ...filters, [filterKey]: '' });
    }
  };

  return (
    <BottomSheet
      visible={visible}
      title={FILTER_TITLES[filterKey]}
      onClose={onClose}
    >
      {keys.map((k) => (
        <View key={k}>
          {filterKey === 'all' ? (
            <Text style={styles.sectionLabel}>{labels[k]}</Text>
          ) : (
            <View style={{ height: 14 }} />
          )}
          <SheetChipGroup
            options={FILTER_OPTIONS[k]}
            value={filters[k]}
            toggleable={k !== 'sort'}
            onSelect={(val) => onChange({ ...filters, [k]: val })}
          />
        </View>
      ))}

      <View style={styles.btnRow}>
        <BrandButton
          label="Clear"
          variant="secondary"
          onPress={handleClear}
          height={48}
          style={{ flex: 1 }}
        />
        <BrandButton
          label="Show events"
          onPress={onClose}
          height={48}
          style={{ flex: 2 }}
        />
      </View>
    </BottomSheet>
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
});
