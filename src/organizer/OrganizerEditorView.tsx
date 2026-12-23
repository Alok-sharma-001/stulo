import React, { useState } from 'react';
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
import { Colors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { OrganizerListing, OpportunityStage } from '../types';

export type EditOpportunitySection =
  | 'basic'
  | 'eligibility'
  | 'registration'
  | 'rounds'
  | 'prizes'
  | 'payment'
  | 'additional'
  | 'banner';

export const EDIT_OPPORTUNITY_SECTIONS: {
  id: EditOpportunitySection;
  label: string;
}[] = [
  { id: 'basic', label: 'Basic details' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'registration', label: 'Registration Settings' },
  { id: 'rounds', label: 'Rounds & Stages' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'payment', label: 'Payment' },
  { id: 'additional', label: 'Additional Info' },
  { id: 'banner', label: 'Banner / Theme' },
];

interface OrganizerEditorViewProps {
  listing: OrganizerListing;
  section: EditOpportunitySection;
  onChangeSection: (next: EditOpportunitySection) => void;
  onSaveListing: (next: OrganizerListing) => void;
  onOpenStageBuilder: (stage: OpportunityStage) => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function OrganizerEditorView({
  listing,
  section,
  onChangeSection,
  onSaveListing,
  onOpenStageBuilder,
  onToast,
}: OrganizerEditorViewProps) {
  const [title, setTitle] = useState(listing.title);
  const [org, setOrg] = useState(listing.org);
  const [mode, setMode] = useState<'Offline' | 'Online'>(listing.mode);
  const [venue, setVenue] = useState(listing.venue);
  const [deadline, setDeadline] = useState(listing.deadline);
  const [eligibility, setEligibility] = useState(listing.eligibility);
  const [minTeam, setMinTeam] = useState(String(listing.minTeam));
  const [maxTeam, setMaxTeam] = useState(String(listing.maxTeam));
  const [rewardText, setRewardText] = useState(listing.rewardText);
  const [prizeAmount, setPrizeAmount] = useState(String(listing.prizeAmount));
  const [fee, setFee] = useState(String(listing.fee));
  const [description, setDescription] = useState(listing.description);
  const [bannerAccent, setBannerAccent] = useState('#3B198C');

  const handlePublish = () => {
    const updated: OrganizerListing = {
      ...listing,
      title: title.trim() || listing.title,
      org: org.trim() || listing.org,
      mode,
      venue: venue.trim(),
      deadline: deadline.trim() || listing.deadline,
      eligibility: eligibility.trim() || listing.eligibility,
      minTeam: Math.max(1, parseInt(minTeam, 10) || 1),
      maxTeam: Math.max(1, parseInt(maxTeam, 10) || 1),
      rewardText: rewardText.trim() || listing.rewardText,
      prizeAmount: Math.max(0, parseInt(prizeAmount, 10) || 0),
      fee: Math.max(0, parseInt(fee, 10) || 0),
      description: description.trim() || listing.description,
      moderationStatus: 'Live',
    };
    onSaveListing(updated);
    onToast(`Saved & published "${updated.title}"`);
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollPad}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.heading}>Edit Opportunity · {listing.kind}</Text>
          <Text style={styles.subheading}>
            Configure details, eligibility, rounds, prizes & publish directly to
            Stulo
          </Text>
        </View>
        <Pressable
          onPress={handlePublish}
          style={({ pressed }) => [
            styles.publishBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <Ionicons name="checkmark-circle" size={16} color={Colors.white} />
          <Text style={styles.publishBtnText}>Save & Publish</Text>
        </Pressable>
      </View>

      {/* Horizontal Tab Pills for Mobile/Compact Quick Switching */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabStrip}
      >
        {EDIT_OPPORTUNITY_SECTIONS.map((s) => {
          const active = section === s.id;
          return (
            <Pressable
              key={s.id}
              onPress={() => onChangeSection(s.id)}
              style={[
                styles.tabPill,
                active && styles.tabPillActive,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              ]}
            >
              <Text
                style={[styles.tabPillText, active && styles.tabPillTextActive]}
              >
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Form Card */}
      <View style={styles.card}>
        {section === 'basic' && (
          <View style={styles.formStack}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Opportunity Title *</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                style={styles.input}
                placeholder="e.g. Hack Sprint 2.0 or Frontend Intern"
              />
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Organiser / Company Name *</Text>
              <TextInput
                value={org}
                onChangeText={setOrg}
                style={styles.input}
              />
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Mode</Text>
              <View style={styles.modeRow}>
                {(['Offline', 'Online'] as const).map((m) => (
                  <Pressable
                    key={m}
                    onPress={() => setMode(m)}
                    style={[
                      styles.modeBtn,
                      mode === m && styles.modeBtnActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.modeBtnText,
                        mode === m && styles.modeBtnTextActive,
                      ]}
                    >
                      {m}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Venue / Location</Text>
              <TextInput
                value={venue}
                onChangeText={setVenue}
                style={styles.input}
                placeholder="Main Auditorium or Remote"
              />
            </View>
          </View>
        )}

        {section === 'eligibility' && (
          <View style={styles.formStack}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Who Can Apply</Text>
              <TextInput
                value={eligibility}
                onChangeText={setEligibility}
                multiline
                style={[styles.input, { minHeight: 84, paddingTop: 10 }]}
              />
            </View>
          </View>
        )}

        {section === 'registration' && (
          <View style={styles.formStack}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Registration Deadline</Text>
              <TextInput
                value={deadline}
                onChangeText={setDeadline}
                style={styles.input}
              />
            </View>
            <View style={styles.twoCol}>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.label}>Min Team Size</Text>
                <TextInput
                  value={minTeam}
                  onChangeText={setMinTeam}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.label}>Max Team Size</Text>
                <TextInput
                  value={maxTeam}
                  onChangeText={setMaxTeam}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
            </View>
          </View>
        )}

        {section === 'rounds' && (
          <View style={styles.formStack}>
            <Text style={styles.label}>Configured Stages & Assessments</Text>
            {listing.stages.map((st) => (
              <View key={st.id} style={styles.stageCard}>
                <View style={styles.stageBadge}>
                  <Text style={styles.stageBadgeText}>{st.code}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stageName}>{st.name}</Text>
                  <Text style={styles.stageMeta}>
                    {st.duration} · {st.questions.length} question(s)
                  </Text>
                </View>
                <Pressable
                  onPress={() => onOpenStageBuilder(st)}
                  style={styles.stageEditBtn}
                >
                  <Text style={styles.stageEditText}>Configure</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {section === 'prizes' && (
          <View style={styles.formStack}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Prize / Stipend Headline</Text>
              <TextInput
                value={rewardText}
                onChangeText={setRewardText}
                style={styles.input}
              />
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Total Cash Pool (₹)</Text>
              <TextInput
                value={prizeAmount}
                onChangeText={setPrizeAmount}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>
        )}

        {section === 'payment' && (
          <View style={styles.formStack}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Registration Fee (₹ · 0 for Free)</Text>
              <TextInput
                value={fee}
                onChangeText={setFee}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>
        )}

        {section === 'additional' && (
          <View style={styles.formStack}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Opportunity Overview & Rules</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                multiline
                style={[styles.input, { minHeight: 110, paddingTop: 10 }]}
              />
            </View>
          </View>
        )}

        {section === 'banner' && (
          <View style={styles.formStack}>
            <Text style={styles.label}>Portal Accent Theme</Text>
            <View style={styles.modeRow}>
              {['#3B198C', '#4532A9', '#1E0C47', '#0F172A'].map((c) => (
                <Pressable
                  key={c}
                  onPress={() => {
                    setBannerAccent(c);
                    onToast('Theme accent updated');
                  }}
                  style={[
                    styles.colorSwatch,
                    { backgroundColor: c },
                    bannerAccent === c && styles.colorSwatchActive,
                  ]}
                />
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#F7F6FC',
  },
  scrollPad: {
    padding: 18,
    gap: 14,
    paddingBottom: 60,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  heading: {
    fontSize: 21,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  subheading: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  publishBtn: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: PURPLE_CTA,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  publishBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  tabStrip: {
    gap: 8,
    paddingVertical: 2,
  },
  tabPill: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: PURPLE_SOFT,
    borderColor: PURPLE_CTA,
  },
  tabPillText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  tabPillTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
  },
  formStack: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 12,
  },
  label: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  input: {
    minHeight: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: '#FAF9FE',
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modeBtn: {
    paddingHorizontal: 16,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  modeBtnActive: {
    backgroundColor: PURPLE_CTA,
    borderColor: PURPLE_CTA,
  },
  modeBtnText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  modeBtnTextActive: {
    color: Colors.white,
    fontFamily: Fonts.displayBold,
  },
  stageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: '#FAF9FE',
  },
  stageBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: PURPLE_SOFT,
  },
  stageBadgeText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  stageName: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  stageMeta: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  stageEditBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: PURPLE_CTA,
  },
  stageEditText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  colorSwatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  colorSwatchActive: {
    borderWidth: 3,
    borderColor: '#DDD6FE',
  },
});
