import React, { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { TeamMemberItem } from '../types';
import { StudentAvatar } from './StudentAvatar';

interface CreateTeamModalProps {
  visible: boolean;
  eventTitle: string;
  maxMembers: number;
  onClose: () => void;
  onConfirmTeam: (teamName: string) => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function CreateTeamModal({
  visible,
  eventTitle,
  maxMembers,
  onClose,
  onConfirmTeam,
  onToast,
}: CreateTeamModalProps) {
  const insets = useSafeAreaInsets();
  const [teamName, setTeamName] = useState('Stulo Builders');
  const [nameError, setNameError] = useState('');
  const [lookingForTeammates, setLookingForTeammates] = useState(true);
  const [discoverTab, setDiscoverTab] = useState<'past' | 'teams' | 'players'>(
    'past'
  );
  const [members, setMembers] = useState<TeamMemberItem[]>([
    {
      id: 'm1',
      name: 'Alok Sharma',
      phone: '+91 91987 93045',
      email: 'aloks92440@gmail.com',
      status: 'Verified',
      isLeader: true,
    },
  ]);

  const handleAddMember = () => {
    if (members.length >= maxMembers) {
      onToast(`Maximum ${maxMembers} members allowed for this event`);
      return;
    }
    const candidateNames = ['Diya Nair', 'Aarav Mehta', 'Riya Patel', 'Kabir Rao'];
    const nextName = candidateNames[(members.length - 1) % candidateNames.length];
    setMembers((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: nextName,
        phone: '+91 98260 11220',
        email: `${nextName.toLowerCase().replace(/\s+/g, '.')}@stulo.in`,
        status: 'Pending',
      },
    ]);
    onToast(`Added ${nextName} to team`);
  };

  const handleSave = () => {
    if (!teamName.trim()) {
      setNameError('Team name is required');
      return;
    }
    setNameError('');
    onConfirmTeam(teamName.trim());
    onToast(`Team "${teamName.trim()}" updated!`);
    onClose();
  };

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
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>{eventTitle}</Text>
              <Text style={styles.title}>Create a team</Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color={DARK_INK} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {/* Team Name Box */}
            <View style={styles.card}>
              <View style={styles.teamHeadRow}>
                <Text style={styles.sectionLabel}>Team Name</Text>
                <Pressable
                  onPress={() => {
                    onToast('Team draft cancelled');
                    onClose();
                  }}
                >
                  <Text style={styles.cancelTeamLink}>Cancel Team</Text>
                </Pressable>
              </View>

              <TextInput
                value={teamName}
                onChangeText={(txt) => {
                  setTeamName(txt);
                  if (nameError) setNameError('');
                }}
                placeholder="Enter your team name"
                style={[
                  styles.input,
                  nameError ? { borderColor: '#DC2626' } : null,
                ]}
              />
              {nameError ? (
                <Text style={styles.errText}>{nameError}</Text>
              ) : null}

              {/* Teammates Header + Looking Toggle */}
              <View style={styles.teammatesHead}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionLabel}>
                    Teammates ({members.length}/{maxMembers})
                  </Text>
                  <Text style={styles.subText}>
                    You can add up to {Math.max(0, maxMembers - members.length)}{' '}
                    additional member(s)
                  </Text>
                </View>
                <View style={styles.toggleWrap}>
                  <Text style={styles.toggleLabel}>Looking for Teammates</Text>
                  <Switch
                    value={lookingForTeammates}
                    onValueChange={setLookingForTeammates}
                    trackColor={{ false: '#D1D5DB', true: '#C4B5FD' }}
                    thumbColor={lookingForTeammates ? PURPLE_CTA : '#F9FAFB'}
                  />
                </View>
              </View>

              {/* Members Stack */}
              <View style={styles.membersList}>
                {members.map((m) => (
                  <View key={m.id} style={styles.memberCard}>
                    <StudentAvatar name={m.name} size={38} />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.memberName}>
                        {m.name} {m.isLeader ? '(Leader)' : ''}
                      </Text>
                      <Text style={styles.memberMeta} numberOfLines={1}>
                        {m.phone} · {m.email}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        m.status === 'Verified' && styles.statusVerified,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          m.status === 'Verified' && { color: '#15803D' },
                        ]}
                      >
                        {m.status}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.actionsRow}>
                <Pressable
                  onPress={handleAddMember}
                  style={styles.addMemberBtn}
                >
                  <Ionicons
                    name="person-add-outline"
                    size={15}
                    color={PURPLE_CTA}
                  />
                  <Text style={styles.addMemberText}>
                    + Add {members.length + 1}nd Member
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => onToast('Invite link copied for teammates')}
                  style={styles.inviteBtn}
                >
                  <Text style={styles.inviteBtnText}>Invite Friends</Text>
                </Pressable>
              </View>

              {/* Status Legend */}
              <View style={styles.legendRow}>
                {[
                  { label: 'Verified', color: '#16A34A' },
                  { label: 'Confirmation Pending', color: '#D97706' },
                  { label: 'Not Added Yet', color: '#6B7280' },
                ].map((leg) => (
                  <View key={leg.label} style={styles.legendItem}>
                    <View
                      style={[styles.legendDot, { backgroundColor: leg.color }]}
                    />
                    <Text style={styles.legendText}>{leg.label}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Peer Matchmaking Card (Right Panel from Canva Screen 4) */}
            <View style={styles.card}>
              <View style={styles.invReqRow}>
                <View style={styles.invPill}>
                  <Text style={styles.invPillText}>Invitations (0)</Text>
                </View>
                <View style={styles.invPill}>
                  <Text style={styles.invPillText}>Requests (0)</Text>
                </View>
              </View>

              <View style={styles.discoverTabs}>
                {(
                  [
                    { id: 'past', label: 'Past teammates' },
                    { id: 'teams', label: 'Teams seeking' },
                    { id: 'players', label: 'Players seeking' },
                  ] as const
                ).map((t) => {
                  const active = discoverTab === t.id;
                  return (
                    <Pressable
                      key={t.id}
                      onPress={() => setDiscoverTab(t.id)}
                      style={[
                        styles.tabChip,
                        active && styles.tabChipActive,
                        Platform.OS === 'web' &&
                          ({ outlineStyle: 'none' } as ViewStyle),
                      ]}
                    >
                      <Text
                        style={[
                          styles.tabChipText,
                          active && styles.tabChipTextActive,
                        ]}
                      >
                        {t.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.emptySuggestions}>
                No friend suggestion right now. Explore other ways to create your
                team.
              </Text>
            </View>
          </ScrollView>

          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom, 14) },
            ]}
          >
            <Pressable onPress={handleSave} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Update Details & Save Team</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.54)',
    justifyContent: 'flex-end',
  },
  sheet: {
    flex: 1,
    maxHeight: '92%',
    backgroundColor: '#F7F6FC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  title: {
    fontSize: 19,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F4F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 16,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
    gap: 12,
    ...Shadows.pill,
  },
  teamHeadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLabel: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  cancelTeamLink: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: '#DC2626',
  },
  input: {
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: '#FAF9FE',
    paddingHorizontal: 12,
    fontSize: 14,
    color: DARK_INK,
  },
  errText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: '#DC2626',
  },
  teammatesHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  subText: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  toggleWrap: {
    alignItems: 'flex-end',
    gap: 3,
  },
  toggleLabel: {
    fontSize: 11,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
  },
  membersList: {
    gap: 8,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: '#FAF9FE',
  },
  memberName: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  memberMeta: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: '#FEF3C7',
  },
  statusVerified: {
    backgroundColor: '#DCFCE7',
  },
  statusText: {
    fontSize: 10.5,
    fontFamily: Fonts.displayBold,
    color: '#92400E',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  addMemberBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: PURPLE_SOFT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addMemberText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  inviteBtn: {
    paddingHorizontal: 14,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    justifyContent: 'center',
  },
  inviteBtnText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  invReqRow: {
    flexDirection: 'row',
    gap: 10,
  },
  invPill: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F4F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  invPillText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  discoverTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tabChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  tabChipActive: {
    backgroundColor: PURPLE_SOFT,
    borderColor: PURPLE_CTA,
  },
  tabChipText: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  tabChipTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  emptySuggestions: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    textAlign: 'center',
    paddingVertical: 10,
  },
  footer: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  saveBtn: {
    height: 46,
    borderRadius: 14,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
});
