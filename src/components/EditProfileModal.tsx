import React, { useEffect, useState } from 'react';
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
import { StudentAvatar } from './StudentAvatar';

export interface ProfileFormState {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  degree: string;
  year: string;
  educationLevel: string;
  relationshipStatus: string;
  interests: string[];
  about: string;
  photoUri?: string;
}

interface EditProfileModalProps {
  visible: boolean;
  value: ProfileFormState;
  onClose: () => void;
  onSave: (next: ProfileFormState) => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const LAVENDER_BG = '#EDE9FE';

const DEGREE_OPTIONS = [
  'Bachelor of Technology (B.Tech.)',
  'Bachelor of Science (B.Sc.)',
  'Bachelor of Business Admin (BBA)',
  'Master of Technology (M.Tech.)',
  'Master of Computer Appl. (MCA)',
] as const;

const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate',
] as const;

const LEVEL_OPTIONS = [
  'Undergraduate',
  'Postgraduate',
  'Diploma',
  'PhD',
] as const;

const RELATIONSHIP_OPTIONS = [
  'Prefer not to say',
  'Single',
  'In a relationship',
  'Focused on career',
] as const;

const INTEREST_OPTIONS = [
  'Making new friends',
  'College networking',
  'Study partner',
  'Project partners',
  'Casual dating',
  'Serious dating',
  'Travel buddies',
  'Gym partners',
  'Party vibe',
  'Food exploration',
  'Music & events',
  'Sports activities',
  'Startups & entrepreneurship',
] as const;

type OpenDropdown = 'degree' | 'year' | 'level' | 'relationship' | null;

function pickAvatarPhoto(onPicked: (uri: string) => void, onFallback: () => void) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    onFallback();
    return;
  }
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    if (typeof URL !== 'undefined' && URL.createObjectURL) {
      onPicked(URL.createObjectURL(file));
    }
  };
  input.click();
}

export function EditProfileModal({
  visible,
  value,
  onClose,
  onSave,
  onToast,
}: EditProfileModalProps) {
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState<ProfileFormState>(value);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);

  useEffect(() => {
    if (visible) {
      setForm(value);
      setOpenDropdown(null);
    }
  }, [visible, value]);

  const toggleInterest = (item: string) => {
    setForm((prev) => {
      const exists = prev.interests.includes(item);
      if (exists) {
        return {
          ...prev,
          interests: prev.interests.filter((x) => x !== item),
        };
      }
      if (prev.interests.length >= 3) {
        onToast('You can choose up to 3 interests');
        return prev;
      }
      return {
        ...prev,
        interests: [...prev.interests, item],
      };
    });
  };

  const renderSelectField = (
    keyName: Exclude<OpenDropdown, null>,
    label: string,
    currentVal: string,
    placeholder: string,
    options: readonly string[],
    onSelect: (opt: string) => void
  ) => {
    const isOpen = openDropdown === keyName;
    const isPlaceholder = !currentVal;
    return (
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Pressable
          onPress={() => setOpenDropdown(isOpen ? null : keyName)}
          style={({ pressed }) => [
            styles.selectBox,
            isOpen && styles.selectBoxActive,
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            pressed && { opacity: 0.88 },
          ]}
        >
          <Text
            numberOfLines={1}
            style={[
              styles.selectText,
              isPlaceholder && { color: Colors.grey },
            ]}
          >
            {currentVal || placeholder}
          </Text>
          <Ionicons
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={Colors.grey}
          />
        </Pressable>

        {isOpen ? (
          <View style={styles.dropdownList}>
            {options.map((opt, idx) => {
              const selected = currentVal === opt;
              return (
                <Pressable
                  key={opt}
                  onPress={() => {
                    onSelect(opt);
                    setOpenDropdown(null);
                  }}
                  style={[
                    styles.dropdownOption,
                    idx < options.length - 1 && styles.dropdownOptionDivider,
                    selected && styles.dropdownOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.dropdownOptionText,
                      selected && { color: PURPLE_CTA, fontFamily: Fonts.displayBold },
                    ]}
                  >
                    {opt}
                  </Text>
                  {selected ? (
                    <Ionicons name="checkmark" size={16} color={PURPLE_CTA} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.pageShell}>
          {/* Top Header */}
          <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
            <Pressable
              onPress={onClose}
              accessibilityLabel="Back from edit profile"
              style={({ pressed }) => [
                styles.backBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.8 },
              ]}
            >
              <Ionicons name="arrow-back" size={20} color={PURPLE_CTA} />
            </Pressable>
            <Text style={styles.headerTitle}>Edit Profile</Text>
            <View style={{ width: 38 }} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollBody,
              { paddingBottom: 28 + insets.bottom },
            ]}
          >
            {/* Profile Photo */}
            <Text style={styles.sectionHeading}>Profile Photo</Text>
            <View style={styles.photoCenter}>
              <Pressable
                onPress={() =>
                  pickAvatarPhoto(
                    (uri) => {
                      setForm((prev) => ({ ...prev, photoUri: uri }));
                      onToast('Profile photo updated');
                    },
                    () => onToast('Photo library available on web & device')
                  )
                }
                style={({ pressed }) => [
                  styles.avatarTouchWrap,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                  pressed && { opacity: 0.88 },
                ]}
              >
                <StudentAvatar
                  name={form.fullName || 'Alok Sharma'}
                  size={96}
                  borderWidth={3}
                  borderColor={Colors.white}
                  image={form.photoUri ? { uri: form.photoUri } : undefined}
                />
                <View style={styles.cameraBadge}>
                  <Ionicons name="camera-outline" size={16} color={Colors.white} />
                </View>
              </Pressable>
              <Text style={styles.photoHint}>Tap to change photo</Text>
            </View>

            {/* Basic Details */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Full Name *</Text>
              <TextInput
                style={[
                  styles.inputBox,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                value={form.fullName}
                onChangeText={(t) => setForm((prev) => ({ ...prev, fullName: t }))}
                placeholder="Enter full name"
                placeholderTextColor={Colors.grey}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Email</Text>
              <View style={[styles.inputBox, styles.inputDisabled]}>
                <Text style={styles.inputDisabledText}>{form.email}</Text>
              </View>
              <Text style={styles.helperCaption}>Email cannot be changed</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Phone (Optional)</Text>
              <TextInput
                style={[
                  styles.inputBox,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                value={form.phone}
                onChangeText={(t) => setForm((prev) => ({ ...prev, phone: t }))}
                placeholder="Enter your phone number"
                placeholderTextColor={Colors.greyLight}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Age</Text>
              <TextInput
                style={[
                  styles.inputBox,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                value={form.age}
                onChangeText={(t) =>
                  setForm((prev) => ({ ...prev, age: t.replace(/[^0-9]/g, '') }))
                }
                placeholder="Enter your age"
                placeholderTextColor={Colors.greyLight}
                keyboardType="number-pad"
                maxLength={2}
              />
            </View>

            <View style={styles.sectionDivider} />

            {/* Education Details */}
            <Text style={styles.sectionHeading}>Education Details</Text>
            {renderSelectField(
              'degree',
              'Degree',
              form.degree,
              'Select degree',
              DEGREE_OPTIONS,
              (opt) => setForm((prev) => ({ ...prev, degree: opt }))
            )}
            {renderSelectField(
              'year',
              'Year',
              form.year,
              'Select year',
              YEAR_OPTIONS,
              (opt) => setForm((prev) => ({ ...prev, year: opt }))
            )}
            {renderSelectField(
              'level',
              'Level of Education',
              form.educationLevel,
              'Select level of education',
              LEVEL_OPTIONS,
              (opt) => setForm((prev) => ({ ...prev, educationLevel: opt }))
            )}

            <View style={styles.sectionDivider} />

            {/* Personal Details */}
            <Text style={styles.sectionHeading}>Personal Details</Text>
            {renderSelectField(
              'relationship',
              'Relationship Status',
              form.relationshipStatus,
              'Select relationship status',
              RELATIONSHIP_OPTIONS,
              (opt) => setForm((prev) => ({ ...prev, relationshipStatus: opt }))
            )}

            {/* Interested In (0/3 selected) */}
            <View style={styles.fieldGroup}>
              <View style={styles.interestHeaderRow}>
                <Text style={styles.fieldLabel}>Interested In</Text>
                <Text style={styles.interestCount}>
                  {form.interests.length}/3 selected
                </Text>
              </View>
              <Text style={styles.helperCaption}>Choose up to 3 interests</Text>

              <View style={styles.interestsWrap}>
                {INTEREST_OPTIONS.map((item) => {
                  const selected = form.interests.includes(item);
                  return (
                    <Pressable
                      key={item}
                      onPress={() => toggleInterest(item)}
                      style={({ pressed }) => [
                        styles.interestChip,
                        selected && styles.interestChipSelected,
                        Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                        pressed && { opacity: 0.82 },
                      ]}
                    >
                      <Text
                        style={[
                          styles.interestChipText,
                          selected && styles.interestChipTextSelected,
                        ]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Bio</Text>
              <TextInput
                multiline
                numberOfLines={3}
                style={[
                  styles.bioInput,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                value={form.about}
                onChangeText={(t) => setForm((prev) => ({ ...prev, about: t }))}
                placeholder="Tell peers about your interests..."
                placeholderTextColor={Colors.greyLight}
              />
            </View>

            {/* Primary Save Button */}
            <Pressable
              onPress={() => {
                if (!form.fullName.trim()) {
                  onToast('Please enter your full name');
                  return;
                }
                onSave({ ...form, fullName: form.fullName.trim() });
              }}
              style={({ pressed }) => [
                styles.saveBtnShadow,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.92, transform: [{ scale: 0.985 }] },
              ]}
            >
              <LinearGradient
                colors={[Colors.heroBottom, Colors.pur]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.saveBtnGrad}
              >
                <Ionicons name="checkmark" size={18} color={Colors.white} />
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </LinearGradient>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.25)',
    alignItems: 'center',
  },
  pageShell: {
    flex: 1,
    width: '100%',
    maxWidth: WEB_MAX_SHELL_WIDTH,
    backgroundColor: '#FAF9FE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  scrollBody: {
    paddingHorizontal: 18,
    paddingTop: 18,
    gap: 14,
  },
  sectionHeading: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  photoCenter: {
    alignItems: 'center',
    paddingVertical: 4,
    gap: 10,
  },
  avatarTouchWrap: {
    position: 'relative',
  },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: PURPLE_CTA,
    borderWidth: 2.5,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoHint: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
  },
  inputBox: {
    height: 46,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    justifyContent: 'center',
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
  },
  inputDisabled: {
    backgroundColor: '#F3F4F6',
    borderColor: '#E5E7EB',
  },
  inputDisabledText: {
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  helperCaption: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#EAE7F2',
    marginVertical: 4,
  },
  selectBox: {
    height: 46,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  selectBoxActive: {
    borderColor: PURPLE_CTA,
  },
  selectText: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
  },
  dropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    overflow: 'hidden',
    ...Shadows.pill,
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  dropdownOptionDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
  },
  dropdownOptionSelected: {
    backgroundColor: LAVENDER_BG,
  },
  dropdownOptionText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  interestHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  interestCount: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: PURPLE_CTA,
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 4,
  },
  interestChip: {
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  interestChipSelected: {
    backgroundColor: LAVENDER_BG,
    borderColor: PURPLE_CTA,
  },
  interestChipText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  interestChipTextSelected: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  bioInput: {
    minHeight: 82,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13.5,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
    textAlignVertical: 'top',
  },
  saveBtnShadow: {
    marginTop: 8,
    borderRadius: 14,
    ...Shadows.card,
  },
  saveBtnGrad: {
    height: 48,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveBtnText: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
});
