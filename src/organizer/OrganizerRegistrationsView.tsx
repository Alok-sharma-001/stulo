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
import { StudentAvatar } from '../components/StudentAvatar';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import {
  OpportunityStage,
  OrganizerListing,
  OrganizerRegistrant,
} from '../types';

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

interface OrganizerRegistrationsViewProps {
  listing: OrganizerListing;
  isWide: boolean;
  onUpdateListing: (next: OrganizerListing) => void;
  onOpenStageBuilder: (stage: OpportunityStage) => void;
  onToast: (msg: string) => void;
}

export function OrganizerRegistrationsView({
  listing,
  isWide,
  onUpdateListing,
  onOpenStageBuilder,
  onToast,
}: OrganizerRegistrationsViewProps) {
  const [selectedStageId, setSelectedStageId] = useState(
    listing.stages[0]?.id ?? 'reg'
  );
  const [regTab, setRegTab] = useState<'All' | 'Complete' | 'Incomplete'>('All');
  const [roundTab, setRoundTab] = useState<
    'All' | 'In Progress' | 'Shortlisted' | 'Rejected'
  >('All');
  const [search, setSearch] = useState('');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(
    null
  );
  const [candidateSubTab, setCandidateSubTab] = useState<
    'profile' | 'assessment' | 'participation'
  >('profile');

  const activeStage =
    listing.stages.find((s) => s.id === selectedStageId) ?? listing.stages[0];
  const isRegStage = activeStage?.kind === 'registration';

  const visibleRegistrants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listing.registrants.filter((r) => {
      if (q) {
        const hay =
          `${r.name} ${r.teamName} ${r.college} ${r.email}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (isRegStage) {
        if (regTab !== 'All' && r.regStatus !== regTab) return false;
      } else {
        if (roundTab !== 'All' && r.roundStatus !== roundTab) return false;
      }
      return true;
    });
  }, [listing.registrants, search, isRegStage, regTab, roundTab]);

  const selectedCandidate =
    listing.registrants.find((c) => c.id === selectedCandidateId) ?? null;

  const setCandidateStatus = (
    candId: string,
    roundStatus: OrganizerRegistrant['roundStatus']
  ) => {
    const nextRegistrants = listing.registrants.map((r) =>
      r.id === candId ? { ...r, roundStatus } : r
    );
    onUpdateListing({ ...listing, registrants: nextRegistrants });
    onToast(`Marked candidate as ${roundStatus}`);
  };

  const handleAddStage = () => {
    const nextIndex = listing.stages.length;
    const newStage: OpportunityStage = {
      id: `r${nextIndex}-${Date.now()}`,
      code: `R${nextIndex}`,
      name: `Round ${nextIndex} Evaluation`,
      subtitle: 'Assessment for opportunity',
      kind: 'assessment',
      duration: '00:30:00',
      purpose: 'Skilling',
      skills: ['Problem Solving'],
      description: 'Timed round configured by organizer.',
      questions: [],
    };
    const nextListing: OrganizerListing = {
      ...listing,
      stages: [...listing.stages, newStage],
    };
    onUpdateListing(nextListing);
    setSelectedStageId(newStage.id);
    onToast(`Added ${newStage.code} stage`);
    onOpenStageBuilder(newStage);
  };

  // SCREEN 10: CANDIDATE DETAILS VIEW
  if (selectedCandidate) {
    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollPad}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => setSelectedCandidateId(null)}
          style={styles.backRow}
        >
          <Ionicons name="arrow-back" size={18} color={PURPLE_CTA} />
          <Text style={styles.backRowText}>Candidate Details</Text>
        </Pressable>

        {/* Sub-navigation: Profile | Assessment | Participation */}
        <View style={styles.subTabsRow}>
          {(
            [
              { id: 'profile', label: 'Profile' },
              {
                id: 'assessment',
                label: `(${listing.stages.filter((s) => s.kind === 'assessment').length}) Assessment for opportunity`,
              },
              { id: 'participation', label: 'Stulo Participation' },
            ] as const
          ).map((t) => {
            const active = candidateSubTab === t.id;
            return (
              <Pressable
                key={t.id}
                onPress={() => setCandidateSubTab(t.id)}
                style={[styles.subTab, active && styles.subTabActive]}
              >
                <Text
                  style={[
                    styles.subTabText,
                    active && styles.subTabTextActive,
                  ]}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {candidateSubTab === 'profile' && (
          <View style={styles.card}>
            <View style={styles.candHeaderRow}>
              <StudentAvatar name={selectedCandidate.name} size={54} />
              <View style={{ flex: 1, minWidth: 160 }}>
                <Text style={styles.candName}>{selectedCandidate.name}</Text>
                <Text style={styles.candCollege}>
                  {selectedCandidate.college}
                </Text>
                <Text style={styles.candMetaLine}>
                  {selectedCandidate.phone} · {selectedCandidate.email} ·{' '}
                  {selectedCandidate.gender}
                </Text>
                <Text style={styles.candEduLine}>
                  {selectedCandidate.educationLevel} |{' '}
                  {selectedCandidate.domain} | {selectedCandidate.branch} |{' '}
                  {selectedCandidate.year}
                </Text>
                <Text style={styles.candTimestamp}>
                  Registered on: {selectedCandidate.registeredOn}
                </Text>
              </View>
              <View style={styles.candStatusActions}>
                <Pressable
                  onPress={() =>
                    setCandidateStatus(selectedCandidate.id, 'Shortlisted')
                  }
                  style={styles.shortlistBtn}
                >
                  <Ionicons name="checkmark" size={15} color="#15803D" />
                  <Text style={styles.shortlistBtnText}>Shortlist</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    setCandidateStatus(selectedCandidate.id, 'Rejected')
                  }
                  style={styles.rejectBtn}
                >
                  <Ionicons name="close" size={15} color="#B91C1C" />
                  <Text style={styles.rejectBtnText}>Reject</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionLabel}>Extended Form Responses</Text>

            <View style={styles.responseBox}>
              <View style={styles.responseHead}>
                <Text style={styles.responseTitle}>Highest Qualification</Text>
                <View style={styles.typePill}>
                  <Text style={styles.typePillText}>Text</Text>
                </View>
              </View>
              <Text style={styles.responseRemark}>
                Remark: What is Your Highest Qualification?
              </Text>
              <Text style={styles.responseVal}>
                {selectedCandidate.highestQualification}
              </Text>
            </View>

            <View style={styles.responseBox}>
              <View style={styles.responseHead}>
                <Text style={styles.responseTitle}>
                  Portfolio / Work Samples
                </Text>
                <View style={styles.typePill}>
                  <Text style={styles.typePillText}>Text</Text>
                </View>
              </View>
              <Text style={styles.responseRemark}>
                Remark: Please Share A Link To Your Portfolio/Work Samples.
              </Text>
              <Text style={styles.responseVal}>
                {selectedCandidate.portfolioUrl}
              </Text>
            </View>
          </View>
        )}

        {candidateSubTab === 'assessment' && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Assessment Score & Status</Text>
            <Text style={styles.candName}>
              Score: {selectedCandidate.score.toFixed(1)} / 10
            </Text>
            <Text style={styles.candCollege}>
              Submission:{' '}
              {selectedCandidate.assessmentSubmitted
                ? 'Submitted & Auto-Evaluated'
                : 'Not attempted yet'}
            </Text>
          </View>
        )}

        {candidateSubTab === 'participation' && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Stulo Campus History</Text>
            <Text style={styles.candCollege}>
              Team Name: {selectedCandidate.teamName}
            </Text>
            <Text style={styles.candMetaLine}>
              Verified Campus Participant · Active in Hackathons & Case Quizzes
            </Text>
          </View>
        )}
      </ScrollView>
    );
  }

  // SCREENS 9 & 11: REGISTRATIONS & STAGES TABLE WORKSPACE
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollPad}
      showsVerticalScrollIndicator={false}
    >
      {/* Breadcrumb */}
      <Text style={styles.breadcrumb}>
        Opportunities / {listing.moderationStatus} {listing.title} /{' '}
        {activeStage?.name}
      </Text>

      <View
        style={[
          styles.workspaceSplit,
          !isWide && { flexDirection: 'column', width: '100%' },
        ]}
      >
        {/* Left / Top Stages Panel */}
        <View
          style={[
            styles.stagesRail,
            isWide ? { width: 230 } : { width: '100%' },
          ]}
        >
          <Text style={styles.railTitle}>Stages</Text>
          <View style={styles.railList}>
            {listing.stages.map((st) => {
              const active = st.id === activeStage?.id;
              return (
                <View key={st.id} style={styles.stageRowWrap}>
                  <Pressable
                    onPress={() => setSelectedStageId(st.id)}
                    style={[
                      styles.stageTile,
                      active && styles.stageTileActive,
                    ]}
                  >
                    <View
                      style={[
                        styles.stageCodeBadge,
                        active && styles.stageCodeBadgeActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stageCodeText,
                          active && styles.stageCodeTextActive,
                        ]}
                      >
                        {st.code}
                      </Text>
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        style={[
                          styles.stageTileTitle,
                          active && { color: PURPLE_CTA },
                        ]}
                        numberOfLines={1}
                      >
                        {st.name}
                      </Text>
                      <Text style={styles.stageTileSub} numberOfLines={1}>
                        {st.subtitle}
                      </Text>
                    </View>
                    {st.kind === 'assessment' && (
                      <Pressable
                        onPress={() => onOpenStageBuilder(st)}
                        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                        accessibilityLabel={`Edit ${st.name}`}
                      >
                        <Ionicons
                          name="settings-outline"
                          size={16}
                          color={PURPLE_CTA}
                        />
                      </Pressable>
                    )}
                  </Pressable>
                </View>
              );
            })}

            <Pressable onPress={handleAddStage} style={styles.addRoundBtn}>
              <Ionicons name="add-circle-outline" size={16} color={PURPLE_CTA} />
              <Text style={styles.addRoundText}>Add New Round Here</Text>
            </Pressable>
          </View>
        </View>

        {/* Right Registrations Table Panel */}
        <View
          style={[
            styles.tablePane,
            !isWide && styles.tablePaneMobile,
          ]}
        >
          {/* Filter Tabs */}
          <View style={styles.tableTabsRow}>
            {isRegStage
              ? (['All', 'Complete', 'Incomplete'] as const).map((tab) => {
                  const active = regTab === tab;
                  const count =
                    tab === 'All'
                      ? listing.registrants.length
                      : listing.registrants.filter((r) => r.regStatus === tab)
                          .length;
                  return (
                    <Pressable
                      key={tab}
                      onPress={() => setRegTab(tab)}
                      style={[styles.subTab, active && styles.subTabActive]}
                    >
                      <Text
                        style={[
                          styles.subTabText,
                          active && styles.subTabTextActive,
                        ]}
                      >
                        {tab} ({count})
                      </Text>
                    </Pressable>
                  );
                })
              : (['All', 'In Progress', 'Shortlisted', 'Rejected'] as const).map(
                  (tab) => {
                    const active = roundTab === tab;
                    const count =
                      tab === 'All'
                        ? listing.registrants.length
                        : listing.registrants.filter(
                            (r) => r.roundStatus === tab
                          ).length;
                    return (
                      <Pressable
                        key={tab}
                        onPress={() => setRoundTab(tab)}
                        style={[styles.subTab, active && styles.subTabActive]}
                      >
                        <Text
                          style={[
                            styles.subTabText,
                            active && styles.subTabTextActive,
                          ]}
                        >
                          {tab} ({count})
                        </Text>
                      </Pressable>
                    );
                  }
                )}
          </View>

          {/* Search & Bulk Action Toolbar */}
          <View style={styles.toolbarWrap}>
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={16} color={Colors.grey} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search here"
                placeholderTextColor={Colors.grey}
                style={[
                  styles.searchInput,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.bulkActionsRow}
            >
              {[
                { label: 'Email', icon: 'mail-outline' },
                { label: 'Certificate', icon: 'ribbon-outline' },
                { label: 'Download Profiles', icon: 'download-outline' },
                { label: 'Evaluate', icon: 'checkmark-done-outline' },
                { label: 'Declare Result', icon: 'trophy-outline' },
              ].map((act) => (
                <Pressable
                  key={act.label}
                  onPress={() =>
                    onToast(`${act.label} triggered for "${activeStage?.name}"`)
                  }
                  style={styles.bulkChip}
                >
                  <Ionicons
                    name={act.icon as keyof typeof Ionicons.glyphMap}
                    size={14}
                    color={PURPLE_CTA}
                  />
                  <Text style={styles.bulkChipText}>{act.label}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Desktop Table vs Native Mobile Candidate Cards */}
          {isWide ? (
            <>
              <View style={styles.tableHead}>
                <Text style={[styles.th, { width: 26 }]}>#</Text>
                <Text style={[styles.th, { flex: 1.5 }]}>
                  {visibleRegistrants.length} TEAMS / PARTICIPANTS
                </Text>
                <Text style={[styles.th, { width: 92 }]}>STATUS</Text>
                {!isRegStage && (
                  <Text style={[styles.th, { width: 70 }]}>SCORE /10</Text>
                )}
                <Text style={[styles.th, { width: 96, textAlign: 'right' }]}>
                  ACTIONS
                </Text>
              </View>

              {visibleRegistrants.map((cand, idx) => (
                <Pressable
                  key={cand.id}
                  onPress={() => {
                    setCandidateSubTab('profile');
                    setSelectedCandidateId(cand.id);
                  }}
                  style={({ pressed }) => [
                    styles.tableRow,
                    pressed && { backgroundColor: '#FAF9FE' },
                  ]}
                >
                  <Text style={[styles.cellNum, { width: 26 }]}>{idx + 1}</Text>

                  <View style={[styles.cellIdentity, { flex: 1.5 }]}>
                    <Text style={styles.candRowName} numberOfLines={1}>
                      {cand.name}
                    </Text>
                    <Text style={styles.candRowSub} numberOfLines={1}>
                      {cand.teamName} · {cand.college}
                    </Text>
                  </View>

                  <View style={{ width: 92 }}>
                    <View
                      style={[
                        styles.statusPill,
                        (isRegStage
                          ? cand.regStatus === 'Complete'
                          : cand.roundStatus === 'Shortlisted') &&
                          styles.statusPillGreen,
                        cand.roundStatus === 'Rejected' && styles.statusPillRed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusPillText,
                          (isRegStage
                            ? cand.regStatus === 'Complete'
                            : cand.roundStatus === 'Shortlisted') &&
                            styles.statusPillTextGreen,
                          cand.roundStatus === 'Rejected' &&
                            styles.statusPillTextRed,
                        ]}
                        numberOfLines={1}
                      >
                        {isRegStage ? cand.regStatus : cand.roundStatus}
                      </Text>
                    </View>
                  </View>

                  {!isRegStage && (
                    <Text style={[styles.scoreVal, { width: 70 }]}>
                      {cand.score.toFixed(1)}
                    </Text>
                  )}

                  <View style={[styles.actionIconsRow, { width: 96 }]}>
                    <Pressable
                      onPress={() => setCandidateStatus(cand.id, 'Shortlisted')}
                      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                      accessibilityLabel={`Shortlist ${cand.name}`}
                      style={styles.iconCircleSm}
                    >
                      <Ionicons name="checkmark" size={14} color="#15803D" />
                    </Pressable>
                    <Pressable
                      onPress={() => setCandidateStatus(cand.id, 'Rejected')}
                      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                      accessibilityLabel={`Reject ${cand.name}`}
                      style={styles.iconCircleSm}
                    >
                      <Ionicons name="close" size={14} color="#B91C1C" />
                    </Pressable>
                    <Pressable
                      onPress={() => onToast(`Email sent to ${cand.email}`)}
                      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                      accessibilityLabel={`Email ${cand.name}`}
                      style={styles.iconCircleSm}
                    >
                      <Ionicons
                        name="mail-outline"
                        size={14}
                        color={PURPLE_CTA}
                      />
                    </Pressable>
                  </View>
                </Pressable>
              ))}
            </>
          ) : (
            <View style={styles.mobileCardsList}>
              {visibleRegistrants.map((cand) => (
                <Pressable
                  key={cand.id}
                  onPress={() => {
                    setCandidateSubTab('profile');
                    setSelectedCandidateId(cand.id);
                  }}
                  style={styles.mobileCandCard}
                >
                  <View style={styles.mobileCandTop}>
                    <StudentAvatar name={cand.name} size={40} />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.candRowName} numberOfLines={1}>
                        {cand.name}
                      </Text>
                      <Text style={styles.candRowSub} numberOfLines={1}>
                        {cand.teamName} · {cand.college}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusPill,
                        (isRegStage
                          ? cand.regStatus === 'Complete'
                          : cand.roundStatus === 'Shortlisted') &&
                          styles.statusPillGreen,
                        cand.roundStatus === 'Rejected' && styles.statusPillRed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusPillText,
                          (isRegStage
                            ? cand.regStatus === 'Complete'
                            : cand.roundStatus === 'Shortlisted') &&
                            styles.statusPillTextGreen,
                          cand.roundStatus === 'Rejected' &&
                            styles.statusPillTextRed,
                        ]}
                      >
                        {isRegStage ? cand.regStatus : cand.roundStatus}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.mobileCandActions}>
                    {!isRegStage && (
                      <Text style={styles.mobileScoreTag}>
                        Score: {cand.score.toFixed(1)}/10
                      </Text>
                    )}
                    <Pressable
                      onPress={() => setCandidateStatus(cand.id, 'Shortlisted')}
                      style={styles.mobileActionPill}
                    >
                      <Ionicons name="checkmark" size={13} color="#15803D" />
                      <Text style={[styles.mobileActionText, { color: '#15803D' }]}>
                        Shortlist
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={() => setCandidateStatus(cand.id, 'Rejected')}
                      style={styles.mobileActionPill}
                    >
                      <Ionicons name="close" size={13} color="#B91C1C" />
                      <Text style={[styles.mobileActionText, { color: '#B91C1C' }]}>
                        Reject
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={() => onToast(`Email sent to ${cand.email}`)}
                      style={styles.mobileActionPill}
                    >
                      <Ionicons
                        name="mail-outline"
                        size={13}
                        color={PURPLE_CTA}
                      />
                      <Text style={styles.mobileActionText}>Email</Text>
                    </Pressable>
                  </View>
                </Pressable>
              ))}
            </View>
          )}
        </View>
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
  breadcrumb: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  workspaceSplit: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  stagesRail: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 14,
    gap: 10,
  },
  railTitle: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  railList: {
    gap: 8,
  },
  stageRowWrap: {},
  stageTile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: Colors.white,
  },
  stageTileActive: {
    backgroundColor: '#F5F3FF',
    borderColor: PURPLE_CTA,
  },
  stageCodeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
    backgroundColor: '#F3F4F6',
  },
  stageCodeBadgeActive: {
    backgroundColor: PURPLE_CTA,
  },
  stageCodeText: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: '#4B5563',
  },
  stageCodeTextActive: {
    color: Colors.white,
  },
  stageTileTitle: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  stageTileSub: {
    fontSize: 11,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  addRoundBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C4B5FD',
    backgroundColor: '#FAF9FE',
  },
  addRoundText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  tablePane: {
    flex: 1,
    minWidth: 0,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    overflow: 'hidden',
    ...Shadows.pill,
  },
  tablePaneMobile: {
    flex: undefined,
    width: '100%',
    maxWidth: '100%',
  },
  tableTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1EFF8',
  },
  subTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  subTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Colors.white,
  },
  subTabActive: {
    backgroundColor: PURPLE_SOFT,
    borderColor: PURPLE_CTA,
  },
  subTabText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  subTabTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  toolbarWrap: {
    padding: 12,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1EFF8',
  },
  searchBox: {
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FAF9FE',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: DARK_INK,
    paddingVertical: 0,
  },
  bulkActionsRow: {
    gap: 8,
  },
  bulkChip: {
    height: 32,
    paddingHorizontal: 11,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: '#F8F7FC',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bulkChipText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  tableHead: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FAF9FE',
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
  },
  th: {
    fontSize: 10.5,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
    letterSpacing: 0.4,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
    gap: 8,
  },
  cellNum: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  cellIdentity: {
    minWidth: 0,
  },
  candRowName: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  candRowSub: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#FEF3C7',
  },
  statusPillGreen: {
    backgroundColor: '#DCFCE7',
  },
  statusPillRed: {
    backgroundColor: '#FEE2E2',
  },
  statusPillText: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: '#92400E',
  },
  statusPillTextGreen: {
    color: '#15803D',
  },
  statusPillTextRed: {
    color: '#B91C1C',
  },
  scoreVal: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  actionIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  iconCircleSm: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F4F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileCardsList: {
    padding: 12,
    gap: 10,
  },
  mobileCandCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: '#FAF9FE',
    padding: 12,
    gap: 10,
  },
  mobileCandTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mobileCandActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  mobileScoreTag: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    marginRight: 'auto',
  },
  mobileActionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EAE7F2',
  },
  mobileActionText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backRowText: {
    fontSize: 16,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
    gap: 12,
  },
  candHeaderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    alignItems: 'flex-start',
  },
  candName: {
    fontSize: 17,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  candCollege: {
    marginTop: 2,
    fontSize: 13.5,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
  },
  candMetaLine: {
    marginTop: 4,
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: '#4B5563',
  },
  candEduLine: {
    marginTop: 3,
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  candTimestamp: {
    marginTop: 4,
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  candStatusActions: {
    flexDirection: 'row',
    gap: 8,
  },
  shortlistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: '#DCFCE7',
  },
  shortlistBtnText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: '#15803D',
  },
  rejectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
  },
  rejectBtnText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: '#B91C1C',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1EFF8',
  },
  sectionLabel: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  responseBox: {
    backgroundColor: '#FAF9FE',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 12,
    gap: 4,
  },
  responseHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  responseTitle: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  typePill: {
    backgroundColor: PURPLE_SOFT,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  typePillText: {
    fontSize: 10.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  responseRemark: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  responseVal: {
    marginTop: 2,
    fontSize: 13.5,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
  },
});
