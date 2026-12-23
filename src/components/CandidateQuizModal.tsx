import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { AssessmentQuestion, OpportunityStage } from '../types';

type QuizPhase = 'start' | 'active' | 'summary';

interface CandidateQuizModalProps {
  visible: boolean;
  stage: OpportunityStage | null;
  eventTitle: string;
  onClose: () => void;
  onSubmitQuiz: () => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

const FALLBACK_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'dq1',
    type: 'mcq',
    section: 'Aptitude',
    title: 'Which HTTP method is idempotent and typically used to update a resource completely?',
    marks: 1,
    options: ['POST', 'PUT', 'PATCH', 'CONNECT'],
    correctIdx: 1,
  },
  {
    id: 'dq2',
    type: 'mcq',
    section: 'Tech',
    title: 'What does O(log n) binary search require on the input array?',
    marks: 1,
    options: [
      'Sorted order',
      'Prime length',
      'All unique values',
      'Doubly linked nodes',
    ],
    correctIdx: 0,
  },
];

export function CandidateQuizModal({
  visible,
  stage,
  eventTitle,
  onClose,
  onSubmitQuiz,
}: CandidateQuizModalProps) {
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<QuizPhase>('start');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revisit, setRevisit] = useState<Record<string, boolean>>({});
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [openAcc, setOpenAcc] = useState<Record<string, boolean>>({});

  const questions =
    stage?.questions && stage.questions.length > 0
      ? stage.questions
      : FALLBACK_QUESTIONS;

  useEffect(() => {
    if (visible) {
      setPhase('start');
      setCurrentIdx(0);
      setAnswers({});
      setRevisit({});
      setConfirmFinish(false);
    }
  }, [visible, stage]);

  if (!stage) return null;

  const q = questions[currentIdx] ?? questions[0];
  const answeredCount = questions.filter((item) => !!answers[item.id]).length;
  const skippedCount = questions.length - answeredCount;
  const totalMarks = questions.reduce((acc, item) => acc + item.marks, 0);

  // Donut Ring Geometry
  const r = 46;
  const circ = 2 * Math.PI * r;
  const answeredArc =
    questions.length > 0 ? circ * (answeredCount / questions.length) : 0;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View
        style={[
          styles.root,
          {
            paddingTop: Math.max(insets.top, 10),
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={20} color={DARK_INK} />
          </Pressable>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.topEyebrow} numberOfLines={1}>
              {eventTitle}
            </Text>
            <Text style={styles.topTitle} numberOfLines={1}>
              {stage.name}
            </Text>
          </View>
          {phase === 'active' && (
            <View style={styles.timerPill}>
              <Ionicons name="time-outline" size={14} color={PURPLE_CTA} />
              <Text style={styles.timerText}>{stage.duration}</Text>
            </View>
          )}
        </View>

        {/* PHASE 1: QUIZ START SCREEN (Screen 15) */}
        {phase === 'start' && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.bodyPad}
          >
            <View style={styles.overviewCard}>
              <Text style={styles.sectionTitle}>Assessment Overview</Text>
              <View style={styles.overviewRow}>
                <View style={styles.ovStat}>
                  <Text style={styles.ovVal}>{questions.length}</Text>
                  <Text style={styles.ovLab}>Questions</Text>
                </View>
                <View style={styles.ovStat}>
                  <Text style={styles.ovVal}>{stage.duration}</Text>
                  <Text style={styles.ovLab}>Duration</Text>
                </View>
                <View style={styles.ovStat}>
                  <Text style={styles.ovVal}>{totalMarks}</Text>
                  <Text style={styles.ovLab}>Marks</Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Key Instructions</Text>
              {[
                'Registered participant or team leader submits responses individually.',
                'Answers save per question; once submitted, responses cannot be re-edited.',
                'Any tab-switching or unauthorized assistance may lead to disqualification.',
                'The organizer decision regarding evaluation & tie-breakers is final.',
              ].map((line, i) => (
                <View key={i} style={styles.instrRow}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={16}
                    color={PURPLE_CTA}
                  />
                  <Text style={styles.instrText}>{line}</Text>
                </View>
              ))}
            </View>

            {[
              {
                k: 'timelines',
                title: 'Timelines & Questions',
                body: `Complete all ${questions.length} questions within ${stage.duration}.`,
              },
              {
                k: 'marking',
                title: 'Marking',
                body: 'Each correct answer awards full section marks with no negative marking.',
              },
              {
                k: 'proctoring',
                title: 'Proctoring Guidelines',
                body: 'Stay on the assessment screen throughout the timed window.',
              },
            ].map((acc) => {
              const open = !!openAcc[acc.k];
              return (
                <Pressable
                  key={acc.k}
                  onPress={() =>
                    setOpenAcc((p) => ({ ...p, [acc.k]: !p[acc.k] }))
                  }
                  style={styles.accCard}
                >
                  <View style={styles.accHead}>
                    <Text style={styles.accTitle}>{acc.title}</Text>
                    <Ionicons
                      name={open ? 'chevron-up' : 'chevron-down'}
                      size={17}
                      color={Colors.grey}
                    />
                  </View>
                  {open && <Text style={styles.accBody}>{acc.body}</Text>}
                </Pressable>
              );
            })}

            <Pressable
              onPress={() => setPhase('active')}
              style={styles.startCta}
            >
              <Text style={styles.startCtaText}>Start Assessment</Text>
            </Pressable>
          </ScrollView>
        )}

        {/* PHASE 2: ACTIVE QUIZ SCREEN (Screen 16) */}
        {phase === 'active' && q && (
          <View style={{ flex: 1 }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.bodyPad}
            >
              {/* Question Palette */}
              <View style={styles.paletteRow}>
                {questions.map((item, idx) => {
                  const active = idx === currentIdx;
                  const done = !!answers[item.id];
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => setCurrentIdx(idx)}
                      style={[
                        styles.palDot,
                        done && styles.palDotDone,
                        active && styles.palDotActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.palText,
                          (done || active) && { color: Colors.white },
                        ]}
                      >
                        {idx + 1}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Question Card */}
              <View style={styles.card}>
                <View style={styles.qMetaRow}>
                  <Text style={styles.qHeading}>
                    Question {currentIdx + 1}.
                  </Text>
                  <View style={styles.qRightActions}>
                    <Pressable
                      onPress={() =>
                        setRevisit((p) => ({ ...p, [q.id]: !p[q.id] }))
                      }
                      style={[
                        styles.revisitPill,
                        revisit[q.id] && styles.revisitPillOn,
                      ]}
                    >
                      <Ionicons
                        name={revisit[q.id] ? 'bookmark' : 'bookmark-outline'}
                        size={14}
                        color={PURPLE_CTA}
                      />
                      <Text style={styles.revisitText}>Re-visit</Text>
                    </Pressable>
                    <Text style={styles.marksText}>
                      Marks : {q.marks.toFixed(2)}
                    </Text>
                  </View>
                </View>

                <Text style={styles.questionPrompt}>{q.title}</Text>

                {q.options && q.options.length > 0 ? (
                  <View style={styles.optionsStack}>
                    {q.options.map((opt, oIdx) => {
                      const picked = answers[q.id] === opt;
                      return (
                        <Pressable
                          key={`${q.id}-${oIdx}`}
                          onPress={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                          }
                          style={[
                            styles.optRow,
                            picked && styles.optRowPicked,
                          ]}
                        >
                          <View
                            style={[
                              styles.radioCircle,
                              picked && styles.radioCirclePicked,
                            ]}
                          >
                            {picked && <View style={styles.radioDot} />}
                          </View>
                          <Text style={styles.optLabel}>{opt}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                ) : (
                  <TextInput
                    value={answers[q.id] ?? ''}
                    onChangeText={(txt) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: txt }))
                    }
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    placeholder="Type your response here..."
                    style={styles.textAnswerInput}
                  />
                )}
              </View>
            </ScrollView>

            {/* Footer: Team ID | Skip | Submit -> */}
            <View style={styles.quizFooter}>
              <Text style={styles.teamIdText} numberOfLines={1}>
                Team ID: aloks92440@gmail.com
              </Text>
              <View style={styles.footerBtns}>
                <Pressable
                  onPress={() => {
                    if (currentIdx < questions.length - 1) {
                      setCurrentIdx((i) => i + 1);
                    } else {
                      setConfirmFinish(true);
                    }
                  }}
                  style={styles.skipBtn}
                >
                  <Text style={styles.skipBtnText}>Skip</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    if (currentIdx < questions.length - 1) {
                      setCurrentIdx((i) => i + 1);
                    } else {
                      setConfirmFinish(true);
                    }
                  }}
                  style={styles.submitBtn}
                >
                  <Text style={styles.submitBtnText}>
                    {currentIdx < questions.length - 1 ? 'Next →' : 'Submit →'}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Confirmation Modal */}
            <Modal
              visible={confirmFinish}
              transparent
              animationType="fade"
              onRequestClose={() => setConfirmFinish(false)}
            >
              <View style={styles.confirmBackdrop}>
                <View style={styles.confirmCard}>
                  <Text style={styles.sectionTitle}>
                    Are you sure you wish to finish the assessment?
                  </Text>
                  <Text style={styles.instrText}>
                    Answered {answeredCount} of {questions.length} questions.
                  </Text>
                  <View style={styles.confirmBtns}>
                    <Pressable
                      onPress={() => setConfirmFinish(false)}
                      style={styles.skipBtn}
                    >
                      <Text style={styles.skipBtnText}>Cancel</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        setConfirmFinish(false);
                        setPhase('summary');
                      }}
                      style={styles.submitBtn}
                    >
                      <Text style={styles.submitBtnText}>Submit</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </Modal>
          </View>
        )}

        {/* PHASE 3: QUIZ FINISH SUMMARY WITH SVG DONUT CHART (Screen 17) */}
        {phase === 'summary' && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.bodyPad}
          >
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Assessment Summary</Text>

              <View style={styles.donutWrap}>
                <Svg width={120} height={120} viewBox="0 0 120 120">
                  <Circle
                    cx={60}
                    cy={60}
                    r={r}
                    stroke="#E5E7EB"
                    strokeWidth={14}
                    fill="none"
                  />
                  <Circle
                    cx={60}
                    cy={60}
                    r={r}
                    stroke="#15803D"
                    strokeWidth={14}
                    strokeDasharray={`${answeredArc.toFixed(1)} ${circ.toFixed(1)}`}
                    rotation={-90}
                    origin="60, 60"
                    fill="none"
                  />
                </Svg>
                <View style={styles.donutCenter}>
                  <Text style={styles.donutTotal}>{questions.length}</Text>
                  <Text style={styles.donutLabel}>Total Questions</Text>
                </View>
              </View>

              <View style={styles.summaryLegend}>
                <View style={styles.sumRow}>
                  <View
                    style={[styles.sumDot, { backgroundColor: '#15803D' }]}
                  />
                  <Text style={styles.sumText}>
                    Answered & Submitted: {answeredCount}
                  </Text>
                </View>
                <View style={styles.sumRow}>
                  <View
                    style={[styles.sumDot, { backgroundColor: '#9CA3AF' }]}
                  />
                  <Text style={styles.sumText}>Skipped: {skippedCount}</Text>
                </View>
              </View>

              <Text style={styles.sectionTitle}>Status of Questions</Text>
              <View style={styles.paletteRow}>
                {questions.map((item, idx) => {
                  const done = !!answers[item.id];
                  return (
                    <View
                      key={item.id}
                      style={[
                        styles.palDot,
                        done ? styles.palDotDone : { backgroundColor: '#D1D5DB' },
                      ]}
                    >
                      <Text style={[styles.palText, { color: Colors.white }]}>
                        {idx + 1}
                      </Text>
                    </View>
                  );
                })}
              </View>

              <View style={styles.confirmBtns}>
                <Pressable onPress={onClose} style={styles.skipBtn}>
                  <Text style={styles.skipBtnText}>Close</Text>
                </Pressable>
                <Pressable onPress={onSubmitQuiz} style={styles.finishBtn}>
                  <Text style={styles.submitBtnText}>Finish</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7F6FC',
  },
  topBar: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F4F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topEyebrow: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  topTitle: {
    fontSize: 16,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: PURPLE_SOFT,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  timerText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  bodyPad: {
    padding: 16,
    gap: 14,
  },
  overviewCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  overviewRow: {
    flexDirection: 'row',
    gap: 10,
  },
  ovStat: {
    flex: 1,
    backgroundColor: '#FAF9FE',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  ovVal: {
    fontSize: 17,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
  },
  ovLab: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
    marginTop: 2,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
    gap: 12,
  },
  instrRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  instrText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontFamily: Fonts.bodyRegular,
    color: '#4B5563',
  },
  accCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 14,
    gap: 8,
  },
  accHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accTitle: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  accBody: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  startCta: {
    height: 48,
    borderRadius: 14,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startCtaText: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  paletteRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  palDot: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  palDotDone: {
    backgroundColor: '#15803D',
  },
  palDotActive: {
    backgroundColor: PURPLE_CTA,
  },
  palText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  qMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  qHeading: {
    fontSize: 15,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  qRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  revisitPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#F4F2FA',
  },
  revisitPillOn: {
    backgroundColor: PURPLE_SOFT,
  },
  revisitText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  marksText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  questionPrompt: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
  },
  optionsStack: {
    gap: 9,
  },
  optRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FAF9FE',
  },
  optRowPicked: {
    borderColor: PURPLE_CTA,
    backgroundColor: PURPLE_SOFT,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCirclePicked: {
    borderColor: PURPLE_CTA,
  },
  radioDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: PURPLE_CTA,
  },
  optLabel: {
    flex: 1,
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  textAnswerInput: {
    minHeight: 100,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 12,
    fontSize: 13.5,
    color: DARK_INK,
  },
  quizFooter: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  teamIdText: {
    flex: 1,
    fontSize: 11.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  footerBtns: {
    flexDirection: 'row',
    gap: 8,
  },
  skipBtn: {
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  skipBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  submitBtn: {
    paddingHorizontal: 18,
    height: 40,
    borderRadius: 11,
    backgroundColor: PURPLE_CTA,
    justifyContent: 'center',
  },
  finishBtn: {
    paddingHorizontal: 20,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#15803D',
    justifyContent: 'center',
  },
  submitBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  confirmBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.56)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  confirmCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  confirmBtns: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 6,
  },
  donutWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    position: 'relative',
  },
  donutCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  donutTotal: {
    fontSize: 22,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  donutLabel: {
    fontSize: 10,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  summaryLegend: {
    gap: 8,
  },
  sumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sumDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  sumText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
});
