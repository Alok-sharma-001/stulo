import React, { useMemo, useState } from 'react';
import {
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
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { WEB_MAX_SHELL_WIDTH } from '../utils/responsive';

export interface CampusOption {
  id: string;
  name: string;
  city: string;
}

export const CAMPUSES: CampusOption[] = [
  { id: 'iipe', name: 'IIPE', city: 'Visakhapatnam, Andhra Pradesh' },
  { id: 'test-campus', name: 'Test Campus', city: 'Delhi, New Delhi' },
  { id: 'doon', name: 'Doon University', city: 'Dehradun, Uttarakhand' },
  { id: 'upes', name: 'UPES', city: 'Dehradun, Uttarakhand' },
  { id: 'graphic-era', name: 'Graphic Era', city: 'Dehradun, Uttarakhand' },
  { id: 'vikrant', name: 'Vikrant University', city: 'Gwalior, Madhya Pradesh' },
  { id: 'iit-delhi', name: 'IIT Delhi', city: 'New Delhi, Delhi' },
  { id: 'dtu', name: 'DTU', city: 'Rohini, New Delhi' },
  { id: 'nsut', name: 'NSUT', city: 'Dwarka, New Delhi' },
  { id: 'bits', name: 'BITS Pilani', city: 'Pilani, Rajasthan' },
  { id: 'nit-trichy', name: 'NIT Trichy', city: 'Tiruchirappalli, Tamil Nadu' },
  { id: 'nitk', name: 'NIT Surathkal', city: 'Mangaluru, Karnataka' },
  { id: 'vit', name: 'VIT Vellore', city: 'Vellore, Tamil Nadu' },
  { id: 'srm', name: 'SRM Institute', city: 'Chennai, Tamil Nadu' },
  { id: 'manipal', name: 'MIT Manipal', city: 'Manipal, Karnataka' },
];

interface SelectCampusModalProps {
  visible: boolean;
  selectedId: string;
  onSelect: (campus: CampusOption) => void;
  onClose: () => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const LAVENDER_BG = '#EDE9FE';

export function SelectCampusModal({
  visible,
  selectedId,
  onSelect,
  onClose,
}: SelectCampusModalProps) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const filteredCampuses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAMPUSES;
    return CAMPUSES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.shell}>
          {/* Top Deep Indigo Hero matching Select Campus Screenshot */}
          <LinearGradient
            colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
            locations={[0, 0.5, 1]}
            style={[styles.hero, { paddingTop: Math.max(insets.top, 14) }]}
          >
            <Pressable
              onPress={() => {
                setQuery('');
                onClose();
              }}
              accessibilityLabel="Close campus picker"
              style={({ pressed }) => [
                styles.closeCircle,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.78 },
              ]}
            >
              <Ionicons name="close" size={18} color={Colors.white} />
            </Pressable>

            <View style={styles.pinOuterRing}>
              <View style={styles.pinInnerCircle}>
                <Ionicons name="location-outline" size={24} color={Colors.white} />
              </View>
            </View>

            <Text style={styles.heroTitle}>Select Campus</Text>
            <Text style={styles.heroSub}>Change your college or university</Text>
          </LinearGradient>

          {/* Search & Scrollable Campus List */}
          <View style={styles.body}>
            <View style={styles.searchWrap}>
              <Ionicons name="search" size={17} color={Colors.grey} />
              <TextInput
                style={[
                  styles.searchInput,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                placeholder="Search campus, city or state..."
                placeholderTextColor={Colors.greyLight}
                value={query}
                onChangeText={setQuery}
              />
              {query.length > 0 ? (
                <Pressable onPress={() => setQuery('')}>
                  <Ionicons name="close-circle" size={17} color={Colors.greyLight} />
                </Pressable>
              ) : null}
            </View>

            <Text style={styles.countLabel}>
              {filteredCampuses.length}{' '}
              {filteredCampuses.length === 1 ? 'campus' : 'campuses'} available
            </Text>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 24 + insets.bottom }}
            >
              {filteredCampuses.map((campus) => {
                const selected = campus.id === selectedId;
                return (
                  <Pressable
                    key={campus.id}
                    onPress={() => {
                      setQuery('');
                      onSelect(campus);
                    }}
                    style={({ pressed }) => [
                      styles.campusRow,
                      selected && styles.campusRowSelected,
                      Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                      pressed && { backgroundColor: '#FAF9FE' },
                    ]}
                  >
                    <View
                      style={[
                        styles.capCircle,
                        selected && styles.capCircleSelected,
                      ]}
                    >
                      <Ionicons
                        name="school-outline"
                        size={19}
                        color={selected ? Colors.white : PURPLE_CTA}
                      />
                    </View>
                    <View style={styles.campusMeta}>
                      <Text
                        style={[
                          styles.campusName,
                          selected && { color: PURPLE_CTA },
                        ]}
                        numberOfLines={1}
                      >
                        {campus.name}
                      </Text>
                      <Text style={styles.campusCity} numberOfLines={1}>
                        {campus.city}
                      </Text>
                    </View>
                    {selected ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={PURPLE_CTA}
                      />
                    ) : (
                      <Ionicons
                        name="chevron-forward"
                        size={16}
                        color={Colors.greyLight}
                      />
                    )}
                  </Pressable>
                );
              })}

              {filteredCampuses.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>
                    No campuses matched “{query}”
                  </Text>
                </View>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.25)',
    alignItems: 'center',
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: WEB_MAX_SHELL_WIDTH,
    backgroundColor: Colors.white,
  },
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 22,
    alignItems: 'center',
    position: 'relative',
  },
  closeCircle: {
    position: 'absolute',
    top: 14,
    right: 16,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinOuterRing: {
    marginTop: 8,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(139, 92, 246, 0.28)',
    borderWidth: 1,
    borderColor: 'rgba(221, 214, 254, 0.36)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinInnerCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#5B21B6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    marginTop: 12,
    fontSize: 22,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.white,
  },
  heroSub: {
    marginTop: 4,
    fontSize: 13,
    fontFamily: Fonts.bodyRegular,
    color: '#D8CCFF',
  },
  body: {
    flex: 1,
    backgroundColor: '#FAF9FE',
    paddingTop: 16,
  },
  searchWrap: {
    marginHorizontal: 16,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 9,
    ...Shadows.pill,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
    paddingVertical: 0,
  },
  countLabel: {
    marginTop: 14,
    marginBottom: 8,
    paddingHorizontal: 18,
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
  },
  campusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
  },
  campusRowSelected: {
    backgroundColor: '#F5F3FF',
  },
  capCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  capCircleSelected: {
    backgroundColor: PURPLE_CTA,
  },
  campusMeta: {
    flex: 1,
    minWidth: 0,
  },
  campusName: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  campusCity: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
  emptyBox: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
});
