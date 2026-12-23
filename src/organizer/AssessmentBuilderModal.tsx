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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CURATED_QUESTION_LIBRARY,
  QUESTION_TYPES,
  QuestionTypeOption,
} from '../data/organizerMockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import {
  AssessmentQuestion,
  OpportunityStage,
  QuestionTypeId,
} from '../types';

type BuilderTab = 'basic' | 'settings' | 'sections' | 'evaluation' | 'declare';

interface AssessmentBuilderModalProps {
  visible: boolean;
  stage: OpportunityStage | null;
  onClose: () => void;
  onSaveStage: (next: OpportunityStage) => void;
  onPlayDemo: (stage: OpportunityStage) => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function AssessmentBuilderModal({
  visible,
  stage,
  onClose,
  onSaveStage,
  onPlayDemo,
  onToast,
}: AssessmentBuilderModalProps) {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<BuilderTab>('basic');
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [purpose, setPurpose] = useState('Skilling');
  const [skillsInput, setSkillsInput] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [duration, setDuration] = useState('00:30:00');
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [newQType, setNewQType] = useState<QuestionTypeId | null>(null);
  const [newQTitle, setNewQTitle] = useState('');
  const [newQSection, setNewQSection] = useState('Core Section');

  useEffect(() => {
    if (visible && stage) {
      setTab('basic');
      setName(stage.name);
      setDesc(stage.description);
      setPurpose(stage.purpose || 'Skilling');
      setSkills(stage.skills || []);
      setDuration(stage.duration || '00:30:00');
      setQuestions(stage.questions || []);
      setPickerOpen(false);
      setNewQType(null);
    }
  }, [visible, stage]);

  if (!stage) return null;

  const buildStagePayload = (): OpportunityStage => ({
    ...stage,
    name: name.trim() || stage.name,
    description: desc.trim() || stage.description,
    purpose,
    skills,
    duration,
    questions,
  });

  const handleSave = () => {
    const payload = buildStagePayload();
    onSaveStage(payload);
    onToast(`Saved "${payload.name}"`);
    onClose();
  };

  const handleSelectQuestionType = (opt: QuestionTypeOption) => {
    setNewQType(opt.id);
    setPickerOpen(false);
    setNewQTitle('');
  };

  const handleAddQuestion = () => {
    if (!newQType || !newQTitle.trim()) return;
    const item: AssessmentQuestion = {
      id: `q-${Date.now()}`,
      type: newQType,
      section: newQSection.trim() || 'General',
      title: newQTitle.trim(),
      marks: 1,
      options:
        newQType === 'mcq' || newQType === 'checkbox'
          ? ['Option A', 'Option B', 'Option C', 'Option D']
          : undefined,
      correctIdx: newQType === 'mcq' ? 0 : undefined,
    };
    setQuestions((prev) => [...prev, item]);
    setNewQType(null);
    setNewQTitle('');
    onToast('Question added to assessment');
  };

  const standardTypes = QUESTION_TYPES.filter((q) => q.group === 'Standard');
  const advancedTypes = QUESTION_TYPES.filter((q) => q.group === 'Advanced');

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View
          style={[
            styles.sheet,
            { paddingTop: Math.max(insets.top, 12) },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerEyebrow}>STAGE & ASSESSMENT BUILDER</Text>
              <Text style={styles.headerTitle}>{name || stage.name}</Text>
            </View>
            <Pressable
              onPress={onClose}
              style={styles.closeCircle}
              accessibilityLabel="Close builder"
            >
              <Ionicons name="close" size={20} color={DARK_INK} />
            </Pressable>
          </View>

          {/* 5 Assessment Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsBar}
            style={{ maxHeight: 48 }}
          >
            {(
              [
                { id: 'basic', label: 'Basic Info' },
                { id: 'settings', label: 'Assessment settings' },
                { id: 'sections', label: 'Sections' },
                { id: 'evaluation', label: 'Evaluation' },
                { id: 'declare', label: 'Declare Result' },
              ] as const
            ).map((t) => {
              const active = tab === t.id;
              return (
                <Pressable
                  key={t.id}
                  onPress={() => setTab(t.id)}
                  style={[
                    styles.tabPill,
                    active && styles.tabPillActive,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <Text
                    style={[
                      styles.tabPillText,
                      active && styles.tabPillTextActive,
                    ]}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Body Content */}
          <ScrollView
            style={styles.body}
            contentContainerStyle={styles.bodyContent}
            showsVerticalScrollIndicator={false}
          >
            {tab === 'basic' && (
              <View style={styles.stack}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Name of Assessment *</Text>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    style={styles.input}
                    placeholder="Coding Round (on Stulo)"
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Description *</Text>
                  <View style={styles.rteToolbar}>
                    {['B', 'I', 'U', 'S', '12pt', 'List'].map((tool) => (
                      <View key={tool} style={styles.rteChip}>
                        <Text style={styles.rteChipText}>{tool}</Text>
                      </View>
                    ))}
                  </View>
                  <TextInput
                    value={desc}
                    onChangeText={setDesc}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    style={[styles.input, { minHeight: 96, paddingTop: 10 }]}
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Purpose of the Assessment *</Text>
                  <View style={styles.pillChoicesRow}>
                    {['Skilling', 'Hiring', 'Screening', 'Hackathon'].map((p) => (
                      <Pressable
                        key={p}
                        onPress={() => setPurpose(p)}
                        style={[
                          styles.choicePill,
                          purpose === p && styles.choicePillActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.choicePillText,
                            purpose === p && styles.choicePillTextActive,
                          ]}
                        >
                          {p}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Skills</Text>
                  <View style={styles.skillInputRow}>
                    <TextInput
                      value={skillsInput}
                      onChangeText={setSkillsInput}
                      placeholder="Search Required Skill"
                      placeholderTextColor={Colors.grey}
                      style={[styles.input, { flex: 1 }]}
                    />
                    <Pressable
                      onPress={() => {
                        if (!skillsInput.trim()) return;
                        setSkills((prev) => [...prev, skillsInput.trim()]);
                        setSkillsInput('');
                      }}
                      style={styles.addSkillBtn}
                    >
                      <Text style={styles.addSkillBtnText}>Add</Text>
                    </Pressable>
                  </View>
                  <View style={styles.pillChoicesRow}>
                    {skills.map((s) => (
                      <View key={s} style={styles.skillTag}>
                        <Text style={styles.skillTagText}>{s}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    Duration of Assessment (hh:mm:ss) *
                  </Text>
                  <TextInput
                    value={duration}
                    onChangeText={setDuration}
                    style={styles.input}
                  />
                </View>
              </View>
            )}

            {tab === 'sections' && (
              <View style={styles.stack}>
                {/* 4 Creation Cards Matching Screen 13 */}
                <Text style={styles.label}>Questions Hub</Text>
                <View style={styles.fourCardsGrid}>
                  <Pressable
                    onPress={() => setPickerOpen(true)}
                    style={styles.hubCard}
                  >
                    <Ionicons
                      name="add-circle-outline"
                      size={22}
                      color={PURPLE_CTA}
                    />
                    <Text style={styles.hubCardTitle}>Create Questions</Text>
                    <Text style={styles.hubCardDesc}>
                      Add MCQs, subjective & coding prompts
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() =>
                      onToast('CSV bulk upload template ready (mock import)')
                    }
                    style={styles.hubCard}
                  >
                    <Ionicons
                      name="cloud-upload-outline"
                      size={22}
                      color={PURPLE_CTA}
                    />
                    <Text style={styles.hubCardTitle}>Bulk Upload</Text>
                    <Text style={styles.hubCardDesc}>
                      Add multiple questions by uploading a CSV sheet
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      setNewQSection('Technical Section');
                      onToast('Added "Technical Section" group');
                    }}
                    style={styles.hubCard}
                  >
                    <Ionicons
                      name="albums-outline"
                      size={22}
                      color={PURPLE_CTA}
                    />
                    <Text style={styles.hubCardTitle}>Add Section</Text>
                    <Text style={styles.hubCardDesc}>
                      Group questions into Quantitative, DI, LR or Tech
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      setQuestions((prev) => [
                        ...prev,
                        ...CURATED_QUESTION_LIBRARY.filter(
                          (lib) => !prev.some((q) => q.id === lib.id)
                        ),
                      ]);
                      onToast('Imported curated questions from Library');
                    }}
                    style={styles.hubCard}
                  >
                    <Ionicons
                      name="library-outline"
                      size={22}
                      color={PURPLE_CTA}
                    />
                    <Text style={styles.hubCardTitle}>Question Library</Text>
                    <Text style={styles.hubCardDesc}>
                      Pick curated expert questions into your round
                    </Text>
                  </Pressable>
                </View>

                {/* Inline New Question Composer after picking a Question Type */}
                {newQType && (
                  <View style={styles.composerBox}>
                    <Text style={styles.composerHead}>
                      New Question ({newQType.toUpperCase()})
                    </Text>
                    <TextInput
                      value={newQTitle}
                      onChangeText={setNewQTitle}
                      placeholder="Enter question prompt..."
                      style={styles.input}
                    />
                    <View style={styles.composerBtns}>
                      <Pressable
                        onPress={() => setNewQType(null)}
                        style={styles.choicePill}
                      >
                        <Text style={styles.choicePillText}>Cancel</Text>
                      </Pressable>
                      <Pressable
                        onPress={handleAddQuestion}
                        style={styles.saveBtn}
                      >
                        <Text style={styles.saveBtnText}>Add Question</Text>
                      </Pressable>
                    </View>
                  </View>
                )}

                {/* Questions List */}
                <View style={styles.questionsList}>
                  <Text style={styles.label}>
                    Questions List ({questions.length})
                  </Text>
                  {questions.length === 0 ? (
                    <Text style={styles.emptyQText}>
                      There is no question in this quiz yet. Use Create
                      Questions or Question Library above.
                    </Text>
                  ) : (
                    questions.map((q, idx) => (
                      <View key={q.id} style={styles.qRowCard}>
                        <Text style={styles.qNum}>Q{idx + 1}</Text>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.qTitle}>{q.title}</Text>
                          <Text style={styles.qMeta}>
                            {q.type.toUpperCase()} · {q.section} · {q.marks} mark
                            {q.marks > 1 ? 's' : ''}
                          </Text>
                        </View>
                      </View>
                    ))
                  )}
                </View>
              </View>
            )}

            {(tab === 'settings' || tab === 'evaluation' || tab === 'declare') && (
              <View style={styles.stack}>
                <View style={styles.composerBox}>
                  <Text style={styles.composerHead}>
                    {tab === 'settings'
                      ? 'Proctoring & Window Settings'
                      : tab === 'evaluation'
                      ? 'Auto-Grading & Cutoff Configuration'
                      : 'Declare Round Results'}
                  </Text>
                  <Text style={styles.emptyQText}>
                    {tab === 'settings'
                      ? 'Tab-switch warning, webcam snapshot toggle, and question randomization are enabled.'
                      : tab === 'evaluation'
                      ? 'Objective MCQs are graded automatically (+1 mark each). Cutoff score: 6.0 / 10.'
                      : 'Once evaluation finishes, publish shortlisted teams directly to R2 / leaderboard.'}
                  </Text>
                  {tab === 'declare' && (
                    <Pressable
                      onPress={() => onToast('Round results published!')}
                      style={[styles.saveBtn, { alignSelf: 'flex-start', marginTop: 8 }]}
                    >
                      <Text style={styles.saveBtnText}>Publish Shortlist</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Bottom Footer Bar */}
          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom, 14) },
            ]}
          >
            <Pressable onPress={onClose} style={styles.choicePill}>
              <Text style={styles.choicePillText}>Close</Text>
            </Pressable>

            <View style={styles.footerRight}>
              <Pressable
                onPress={() => onPlayDemo(buildStagePayload())}
                style={styles.playDemoBtn}
              >
                <Ionicons name="play-outline" size={16} color={PURPLE_CTA} />
                <Text style={styles.playDemoText}>Play Demo</Text>
              </Pressable>

              <Pressable onPress={handleSave} style={styles.saveBtn}>
                <Text style={styles.saveBtnText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Sub-Drawer: Select Question Type (All 12 Types from Screen 14) */}
        <Modal
          visible={pickerOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setPickerOpen(false)}
        >
          <View style={styles.pickerBackdrop}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => setPickerOpen(false)}
            />
            <View style={styles.pickerCard}>
              <View style={styles.pickerHeader}>
                <Text style={styles.headerTitle}>Select Question Type</Text>
                <Pressable onPress={() => setPickerOpen(false)}>
                  <Ionicons name="close" size={20} color={DARK_INK} />
                </Pressable>
              </View>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.pickerList}
              >
                <Text style={styles.pickerGroupTitle}>Standard</Text>
                {standardTypes.map((opt) => (
                  <Pressable
                    key={opt.id}
                    onPress={() => handleSelectQuestionType(opt)}
                    style={styles.pickerRow}
                  >
                    <View style={styles.pickerIcon}>
                      <Ionicons
                        name={opt.icon as keyof typeof Ionicons.glyphMap}
                        size={18}
                        color={PURPLE_CTA}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.qTitle}>{opt.label}</Text>
                      <Text style={styles.qMeta}>{opt.desc}</Text>
                    </View>
                  </Pressable>
                ))}

                <Text style={[styles.pickerGroupTitle, { marginTop: 12 }]}>
                  Advanced
                </Text>
                {advancedTypes.map((opt) => (
                  <Pressable
                    key={opt.id}
                    onPress={() => handleSelectQuestionType(opt)}
                    style={styles.pickerRow}
                  >
                    <View style={styles.pickerIcon}>
                      <Ionicons
                        name={opt.icon as keyof typeof Ionicons.glyphMap}
                        size={18}
                        color={PURPLE_CTA}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.qTitle}>{opt.label}</Text>
                      <Text style={styles.qMeta}>{opt.desc}</Text>
                    </View>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.56)',
    justifyContent: 'flex-end',
  },
  sheet: {
    flex: 1,
    maxHeight: '94%',
    backgroundColor: '#F7F6FC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
  },
  headerEyebrow: {
    fontSize: 10.5,
    letterSpacing: 0.7,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  closeCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F4F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsBar: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
    alignItems: 'center',
  },
  tabPill: {
    height: 32,
    paddingHorizontal: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DDD6FE',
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
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 18,
    paddingBottom: 36,
  },
  stack: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  input: {
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    fontSize: 13.5,
    color: DARK_INK,
  },
  rteToolbar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    padding: 6,
    backgroundColor: '#F1EFF8',
    borderRadius: 8,
  },
  rteChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
    backgroundColor: Colors.white,
  },
  rteChipText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  pillChoicesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choicePill: {
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  choicePillActive: {
    backgroundColor: PURPLE_CTA,
    borderColor: PURPLE_CTA,
  },
  choicePillText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  choicePillTextActive: {
    color: Colors.white,
  },
  skillInputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  addSkillBtn: {
    paddingHorizontal: 16,
    height: 42,
    borderRadius: 10,
    backgroundColor: PURPLE_SOFT,
    justifyContent: 'center',
  },
  addSkillBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  skillTag: {
    backgroundColor: PURPLE_SOFT,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  skillTagText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  fourCardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  hubCard: {
    flexBasis: '47%',
    flexGrow: 1,
    minWidth: 132,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 14,
    gap: 5,
    ...Shadows.pill,
  },
  hubCardTitle: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  hubCardDesc: {
    fontSize: 11.5,
    lineHeight: 16,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  composerBox: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 14,
    gap: 10,
  },
  composerHead: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  composerBtns: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  questionsList: {
    gap: 8,
  },
  emptyQText: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  qRowCard: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 12,
  },
  qNum: {
    fontSize: 12.5,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
  },
  qTitle: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  qMeta: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 2,
  },
  footer: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
    paddingHorizontal: 18,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerRight: {
    flexDirection: 'row',
    gap: 10,
  },
  playDemoBtn: {
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: PURPLE_SOFT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  playDemoText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  saveBtn: {
    height: 40,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  pickerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.56)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  pickerCard: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '85%',
    backgroundColor: Colors.white,
    borderRadius: 20,
    overflow: 'hidden',
  },
  pickerHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pickerList: {
    padding: 16,
    gap: 8,
  },
  pickerGroupTitle: {
    fontSize: 11.5,
    letterSpacing: 0.7,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
  },
  pickerIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: PURPLE_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
