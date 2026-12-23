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
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Polyline, Rect } from 'react-native-svg';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { OrganizerListing } from '../types';

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

interface DashboardViewProps {
  listing: OrganizerListing;
  isWide: boolean;
  onUpdateListing: (next: OrganizerListing) => void;
  onOpenPreview: () => void;
  onOpenHostModal: () => void;
  onOpenRegistrations: () => void;
  onToast: (msg: string) => void;
}

export function OrganizerDashboardView({
  listing,
  isWide,
  onUpdateListing,
  onOpenPreview,
  onOpenHostModal,
  onOpenRegistrations,
  onToast,
}: DashboardViewProps) {
  const [editingDeadline, setEditingDeadline] = useState(false);
  const [deadlineDraft, setDeadlineDraft] = useState(listing.deadline);
  const [qrVisible, setQrVisible] = useState(false);

  const completeCount = listing.registrants.filter(
    (r) => r.regStatus === 'Complete'
  ).length;
  const totalCount = listing.registrants.length;

  const maleCount = listing.registrants.filter(
    (r) => r.gender === 'Male'
  ).length;
  const femaleCount = listing.registrants.filter(
    (r) => r.gender === 'Female'
  ).length;

  const domainCounts = [
    {
      label: 'Engineering',
      count: listing.registrants.filter((r) => r.domain === 'Engineering').length,
      color: PURPLE_CTA,
    },
    {
      label: 'Management',
      count: listing.registrants.filter((r) => r.domain === 'Management').length,
      color: '#6D28D9',
    },
    {
      label: 'Design',
      count: listing.registrants.filter((r) => r.domain === 'Design').length,
      color: '#0EA5E9',
    },
    {
      label: 'Others',
      count: listing.registrants.filter((r) => r.domain === 'Others').length,
      color: '#10B981',
    },
  ];

  // Build SVG polyline points for Registration Overview chart
  const counts = listing.dailyCounts.length ? listing.dailyCounts : [4, 8, 12, 18];
  const maxVal = Math.max(...counts, 1);
  const polyPoints = counts
    .map((val, idx) => {
      const x =
        counts.length === 1
          ? 140
          : Math.round((idx / (counts.length - 1)) * 276 + 12);
      const y = Math.round(92 - (val / maxVal) * 72);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <ScrollView
      style={styles.scroll}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollPad}
    >
      {/* Hero Banner Header */}
      <View style={styles.topHeaderRow}>
        <View style={{ flex: 1, minWidth: 200 }}>
          <View style={styles.kindTagRow}>
            <View style={styles.kindTagPill}>
              <Text style={styles.kindTagText}>{listing.kind}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                listing.moderationStatus === 'Live' && styles.statusBadgeLive,
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  listing.moderationStatus === 'Live' &&
                    styles.statusBadgeTextLive,
                ]}
              >
                {listing.moderationStatus}
              </Text>
            </View>
          </View>
          <Text style={styles.listingHeading}>{listing.title}</Text>
          <Text style={styles.listingSub}>
            Manage and monitor your opportunity with real-time insights from
            this dashboard
          </Text>
        </View>

        <View style={styles.headerBtnGroup}>
          <Pressable
            onPress={onOpenPreview}
            style={({ pressed }) => [
              styles.secondaryHeaderBtn,
              pressed && { opacity: 0.86 },
            ]}
          >
            <Ionicons name="eye-outline" size={16} color={PURPLE_CTA} />
            <Text style={styles.secondaryHeaderBtnText}>View Opportunity</Text>
          </Pressable>

          <Pressable
            onPress={onOpenHostModal}
            style={({ pressed }) => [
              styles.primaryHeaderBtn,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Ionicons name="add" size={17} color={Colors.white} />
            <Text style={styles.primaryHeaderBtnText}>Host Opportunity</Text>
          </Pressable>
        </View>
      </View>

      {/* KPI Metrics Grid */}
      <View style={[styles.kpiGrid, isWide && styles.kpiGridWide]}>
        <Pressable onPress={onOpenRegistrations} style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Complete Registrations</Text>
          <Text style={styles.kpiVal}>{completeCount}</Text>
          <Text style={styles.kpiSub}>Total Registrations: {totalCount}</Text>
        </Pressable>

        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Brand Impressions</Text>
          <Text style={styles.kpiVal}>{listing.impressions}</Text>
          <Text style={styles.kpiSub}>+18% vs last 7 days</Text>
        </View>

        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Ratings & Reviews</Text>
          <Text style={styles.kpiVal}>{listing.ratings}</Text>
          <Text style={styles.kpiSub}>Verified student score</Text>
        </View>

        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Payments</Text>
          <Text style={styles.kpiVal}>
            {listing.fee > 0 ? `₹${listing.fee}` : 'Free'}
          </Text>
          <Pressable
            onPress={() => onToast('Payment gateway collection is enabled')}
          >
            <Text style={styles.kpiLinkText}>
              {listing.fee > 0 ? 'Manage Payouts' : 'Enable Payments →'}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Share & QR Card */}
      <LinearGradient
        colors={['#1E0C47', '#35177C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.shareBanner}
      >
        <View style={{ flex: 1, minWidth: 180 }}>
          <Text style={styles.shareTitle}>Share Opportunity</Text>
          <Text style={styles.shareSub}>
            Share on social media, WhatsApp groups, or generate a campus QR
            poster.
          </Text>
        </View>
        <View style={styles.shareActions}>
          {(
            [
              { label: 'Share Now', icon: 'share-social-outline' },
              { label: 'QR Code', icon: 'qr-code-outline' },
            ] as const
          ).map((act) => (
            <Pressable
              key={act.label}
              onPress={() =>
                act.label === 'QR Code'
                  ? setQrVisible(true)
                  : onToast(`Share link copied for "${listing.title}"`)
              }
              style={styles.sharePillBtn}
            >
              <Ionicons name={act.icon} size={15} color={PURPLE_CTA} />
              <Text style={styles.sharePillText}>{act.label}</Text>
            </Pressable>
          ))}
        </View>
      </LinearGradient>

      {/* Charts & Quick Edits Row */}
      <View style={[styles.twoColRow, !isWide && { flexDirection: 'column' }]}>
        {/* Registration Overview SVG Chart */}
        <View style={[styles.card, { flex: 1.2 }]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Registration Overview</Text>
            <Text style={styles.cardHint}>Last 7 days</Text>
          </View>
          <View style={styles.chartBox}>
            <Svg width="100%" height={106} viewBox="0 0 300 106">
              <Rect
                x="0"
                y="0"
                width="300"
                height="106"
                rx="12"
                fill="#FAF9FE"
              />
              <Polyline
                fill="none"
                stroke={PURPLE_CTA}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polyPoints}
              />
            </Svg>
          </View>
          <View style={styles.legendRow}>
            <Text style={styles.legendText}>Total: {totalCount}</Text>
            <Text style={styles.legendText}>Male: {maleCount}</Text>
            <Text style={styles.legendText}>Female: {femaleCount}</Text>
          </View>
        </View>

        {/* Domains Breakdown + Gender Distribution */}
        <View style={[styles.card, { flex: 1 }]}>
          <Text style={styles.cardTitle}>Domains & Gender</Text>
          <View style={styles.domainList}>
            {domainCounts.map((d) => {
              const pct = totalCount
                ? Math.round((d.count / totalCount) * 100)
                : 0;
              return (
                <View key={d.label} style={styles.domainRow}>
                  <View style={styles.domainHead}>
                    <Text style={styles.domainName}>{d.label}</Text>
                    <Text style={styles.domainPct}>
                      {d.count} ({pct}%)
                    </Text>
                  </View>
                  <View style={styles.domainTrack}>
                    <View
                      style={[
                        styles.domainFill,
                        { width: `${Math.max(pct, 4)}%`, backgroundColor: d.color },
                      ]}
                    />
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* Quick Edits Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Edits</Text>

        <View style={styles.quickRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.quickLabel}>Registration Deadline</Text>
            {editingDeadline ? (
              <TextInput
                value={deadlineDraft}
                onChangeText={setDeadlineDraft}
                style={styles.quickInput}
              />
            ) : (
              <Text style={styles.quickVal}>{listing.deadline}</Text>
            )}
          </View>
          <Pressable
            onPress={() => {
              if (editingDeadline) {
                onUpdateListing({ ...listing, deadline: deadlineDraft });
                onToast('Deadline updated');
              }
              setEditingDeadline((v) => !v);
            }}
            style={styles.quickEditBtn}
          >
            <Text style={styles.quickEditText}>
              {editingDeadline ? 'Save' : 'Edit'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.quickDivider} />

        <View style={styles.quickRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.quickLabel}>Visibility</Text>
            <Text style={styles.quickVal}>
              {listing.visibility === 'public'
                ? 'Public · Listed across Stulo campus feeds'
                : 'Private · Invite link only'}
            </Text>
          </View>
          <Switch
            value={listing.visibility === 'public'}
            onValueChange={(pub) => {
              onUpdateListing({
                ...listing,
                visibility: pub ? 'public' : 'private',
              });
              onToast(
                pub
                  ? 'Listing visibility set to Public'
                  : 'Listing set to Private'
              );
            }}
            trackColor={{ false: '#D1D5DB', true: '#C4B5FD' }}
            thumbColor={
              listing.visibility === 'public' ? PURPLE_CTA : '#F9FAFB'
            }
          />
        </View>

        <View style={styles.quickDivider} />

        <View style={styles.quickRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.quickLabel}>Competition Branding</Text>
            <Text style={styles.quickVal}>{listing.branding}</Text>
          </View>
          <Pressable
            onPress={() => {
              const nextBrand =
                listing.branding === 'Only Stulo' ? 'Co-Branded' : 'Only Stulo';
              onUpdateListing({ ...listing, branding: nextBrand });
              onToast(`Branding switched to ${nextBrand}`);
            }}
            style={styles.quickEditBtn}
          >
            <Text style={styles.quickEditText}>Switch</Text>
          </Pressable>
        </View>
      </View>

      {/* QR Code Preview Modal */}
      <Modal
        visible={qrVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setQrVisible(false)}
      >
        <View style={styles.qrBackdrop}>
          <View style={styles.qrCard}>
            <Text style={styles.cardTitle}>Opportunity QR Poster</Text>
            <View style={styles.qrPreviewBox}>
              <Ionicons name="qr-code" size={112} color={DARK_INK} />
            </View>
            <Text style={styles.qrHint}>{listing.title}</Text>
            <Pressable
              onPress={() => {
                setQrVisible(false);
                onToast('QR Code ready for sharing');
              }}
              style={[styles.primaryHeaderBtn, { marginTop: 14 }]}
            >
              <Text style={styles.primaryHeaderBtnText}>Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

interface SubSectionProps {
  section: 'stats' | 'roles' | 'emails' | 'discussions' | 'notifications';
  listing: OrganizerListing;
  onToast: (msg: string) => void;
}

export function OrganizerUtilityView({
  section,
  listing,
  onToast,
}: SubSectionProps) {
  const [chartMode, setChartMode] = useState<'line' | 'pie'>('line');
  const [emailSubject, setEmailSubject] = useState(
    `Important update regarding ${listing.title}`
  );
  const [emailBody, setEmailBody] = useState(
    'Hi participants,\n\nPlease make sure to complete your team & round assessment before the deadline.'
  );
  const [replyDraft, setReplyDraft] = useState('');
  const [replies, setReplies] = useState<string[]>([
    'Yes, inter-college teams of up to 4 members are welcome to apply!',
  ]);
  const [roles, setRoles] = useState([
    { name: 'Alok Sharma', email: 'aloks92440@gmail.com', role: 'Admin' },
    { name: 'Priya Nair', email: 'priya@testcampus.in', role: 'Evaluator' },
  ]);

  if (section === 'stats') {
    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollPad}
      >
        <View style={styles.topHeaderRow}>
          <View>
            <Text style={styles.listingHeading}>Opportunity Stats</Text>
            <Text style={styles.listingSub}>
              Conversion funnel, demographics & registration telemetry
            </Text>
          </View>
          <View style={styles.toggleRow}>
            {(['line', 'pie'] as const).map((m) => (
              <Pressable
                key={m}
                onPress={() => setChartMode(m)}
                style={[
                  styles.toggleChip,
                  chartMode === m && styles.toggleChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.toggleChipText,
                    chartMode === m && styles.toggleChipTextActive,
                  ]}
                >
                  {m === 'line' ? 'Line Chart' : 'Pie Breakdown'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {chartMode === 'line'
              ? 'Daily Registration Velocity'
              : 'Stage Conversion Breakdown'}
          </Text>
          <View style={styles.funnelList}>
            {[
              { label: 'Opportunity Page Views', val: listing.impressions },
              { label: 'Started Registration', val: listing.registrants.length + 2 },
              { label: 'Completed Registrations', val: listing.registrants.length },
              {
                label: 'Shortlisted in R1',
                val: listing.registrants.filter(
                  (r) => r.roundStatus === 'Shortlisted'
                ).length,
              },
            ].map((row) => (
              <View key={row.label} style={styles.funnelRow}>
                <Text style={styles.quickLabel}>{row.label}</Text>
                <Text style={styles.funnelNum}>{row.val}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    );
  }

  if (section === 'roles') {
    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollPad}
      >
        <View style={styles.topHeaderRow}>
          <View>
            <Text style={styles.listingHeading}>Manage Roles</Text>
            <Text style={styles.listingSub}>
              Invite co-organizers, judges, and evaluators
            </Text>
          </View>
          <Pressable
            onPress={() => {
              setRoles((prev) => [
                ...prev,
                {
                  name: 'Campus Coordinator',
                  email: 'coord@stulo.in',
                  role: 'Moderator',
                },
              ]);
              onToast('Added Campus Coordinator as Moderator');
            }}
            style={styles.primaryHeaderBtn}
          >
            <Ionicons name="person-add-outline" size={16} color={Colors.white} />
            <Text style={styles.primaryHeaderBtnText}>Add Collaborator</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          {roles.map((r, i) => (
            <View
              key={`${r.email}-${i}`}
              style={[
                styles.quickRow,
                i < roles.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: '#F1EFF8',
                  paddingBottom: 12,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.quickLabel}>{r.name}</Text>
                <Text style={styles.quickVal}>{r.email}</Text>
              </View>
              <View style={styles.kindTagPill}>
                <Text style={styles.kindTagText}>{r.role}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    );
  }

  if (section === 'emails') {
    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollPad}
      >
        <Text style={styles.listingHeading}>Manage Emails</Text>
        <Text style={[styles.listingSub, { marginBottom: 14 }]}>
          Broadcast round reminders and result updates to registered candidates
        </Text>
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Subject</Text>
          <TextInput
            value={emailSubject}
            onChangeText={setEmailSubject}
            style={styles.textField}
          />
          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>Message</Text>
          <TextInput
            value={emailBody}
            onChangeText={setEmailBody}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={[styles.textField, { minHeight: 110, paddingTop: 10 }]}
          />
          <Pressable
            onPress={() =>
              onToast(
                `Email queued for ${listing.registrants.length} participant(s)`
              )
            }
            style={[
              styles.primaryHeaderBtn,
              { alignSelf: 'flex-start', marginTop: 14 },
            ]}
          >
            <Ionicons name="send-outline" size={15} color={Colors.white} />
            <Text style={styles.primaryHeaderBtnText}>Send Broadcast</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  if (section === 'discussions') {
    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollPad}
      >
        <Text style={styles.listingHeading}>Discussions</Text>
        <Text style={[styles.listingSub, { marginBottom: 14 }]}>
          Answer participant questions publicly on the opportunity page
        </Text>
        <View style={styles.card}>
          <Text style={styles.quickLabel}>
            Question from Aarav Mehta · 2h ago
          </Text>
          <Text style={styles.quickVal}>
            Can students from different colleges form a team for {listing.title}?
          </Text>
          <View style={styles.replyList}>
            {replies.map((rep, idx) => (
              <View key={idx} style={styles.replyBubble}>
                <Text style={styles.replyText}>Organizer: {rep}</Text>
              </View>
            ))}
          </View>
          <View style={styles.replyRow}>
            <TextInput
              value={replyDraft}
              onChangeText={setReplyDraft}
              placeholder="Write an official organizer reply..."
              placeholderTextColor={Colors.grey}
              style={[styles.textField, { flex: 1 }]}
            />
            <Pressable
              onPress={() => {
                if (!replyDraft.trim()) return;
                setReplies((p) => [...p, replyDraft.trim()]);
                setReplyDraft('');
                onToast('Reply posted to Discussions');
              }}
              style={styles.primaryHeaderBtn}
            >
              <Text style={styles.primaryHeaderBtnText}>Reply</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollPad}>
      <Text style={styles.listingHeading}>Manage Notifications</Text>
      <Text style={[styles.listingSub, { marginBottom: 14 }]}>
        Send push alerts for upcoming deadlines and round announcements
      </Text>
      <View style={styles.card}>
        <Text style={styles.quickLabel}>Push Alert Templates</Text>
        <View style={{ gap: 10, marginTop: 10 }}>
          {[
            'Deadline Reminder: 24 hours left to submit!',
            'Round 1 Assessment is now live — click to start',
            'Shortlist results declared — check your status',
          ].map((tpl) => (
            <View key={tpl} style={styles.quickRow}>
              <Text style={[styles.quickVal, { flex: 1 }]}>{tpl}</Text>
              <Pressable
                onPress={() => onToast('Push notification dispatched!')}
                style={styles.quickEditBtn}
              >
                <Text style={styles.quickEditText}>Send</Text>
              </Pressable>
            </View>
          ))}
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
    gap: 16,
    paddingBottom: 60,
  },
  topHeaderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  kindTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  kindTagPill: {
    backgroundColor: PURPLE_SOFT,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  kindTagText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  statusBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusBadgeLive: {
    backgroundColor: '#DCFCE7',
  },
  statusBadgeText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: '#92400E',
  },
  statusBadgeTextLive: {
    color: '#15803D',
  },
  listingHeading: {
    fontSize: 22,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  listingSub: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  headerBtnGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  secondaryHeaderBtn: {
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  secondaryHeaderBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  primaryHeaderBtn: {
    height: 40,
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: PURPLE_CTA,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  primaryHeaderBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  kpiGridWide: {
    flexWrap: 'nowrap',
  },
  kpiCard: {
    flex: 1,
    minWidth: 146,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 14,
    ...Shadows.pill,
  },
  kpiLabel: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  kpiVal: {
    marginTop: 6,
    fontSize: 23,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  kpiSub: {
    marginTop: 3,
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  kpiLinkText: {
    marginTop: 4,
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  shareBanner: {
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  shareTitle: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  shareSub: {
    marginTop: 2,
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: '#D8CCFF',
  },
  shareActions: {
    flexDirection: 'row',
    gap: 8,
  },
  sharePillBtn: {
    height: 36,
    paddingHorizontal: 13,
    borderRadius: 18,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sharePillText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  cardHint: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  chartBox: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  legendText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: '#4B5563',
  },
  domainList: {
    marginTop: 12,
    gap: 10,
  },
  domainRow: {
    gap: 4,
  },
  domainHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  domainName: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  domainPct: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
  },
  domainTrack: {
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#F1EFF8',
    overflow: 'hidden',
  },
  domainFill: {
    height: '100%',
    borderRadius: 3.5,
  },
  quickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 8,
  },
  quickLabel: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  quickVal: {
    marginTop: 2,
    fontSize: 12.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  quickInput: {
    marginTop: 4,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#C4B5FD',
    paddingHorizontal: 10,
    fontSize: 13,
    color: DARK_INK,
  },
  quickEditBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: PURPLE_SOFT,
  },
  quickEditText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  quickDivider: {
    height: 1,
    backgroundColor: '#F1EFF8',
    marginVertical: 4,
  },
  qrBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  qrCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  qrPreviewBox: {
    marginTop: 14,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#F8F7FC',
    borderWidth: 1,
    borderColor: '#EAE7F2',
  },
  qrHint: {
    marginTop: 10,
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: Colors.white,
  },
  toggleChipActive: {
    backgroundColor: PURPLE_CTA,
    borderColor: PURPLE_CTA,
  },
  toggleChipText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
  },
  toggleChipTextActive: {
    color: Colors.white,
  },
  funnelList: {
    marginTop: 12,
    gap: 10,
  },
  funnelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1EFF8',
  },
  funnelNum: {
    fontSize: 16,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    marginBottom: 6,
  },
  textField: {
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: '#FAF9FE',
    paddingHorizontal: 12,
    fontSize: 13.5,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
  },
  replyList: {
    marginTop: 12,
    gap: 8,
  },
  replyBubble: {
    backgroundColor: '#F4F2FA',
    padding: 10,
    borderRadius: 10,
  },
  replyText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
});
