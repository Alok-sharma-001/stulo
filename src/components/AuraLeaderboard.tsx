import React, { useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { APP_IMAGES, PEOPLE } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { useResponsiveLayout } from '../utils/responsive';
import { Icon } from './Icon';
import { StudentAvatar } from './StudentAvatar';

type Timeframe = 'This Week' | 'This Month' | 'All Time';

interface LeaderboardRow {
  rank: number;
  name: string;
  meta: string;
  aura: string;
}

interface LeaderboardDataset {
  rows: LeaderboardRow[];
  you: {
    rank: string;
    aura: string;
    delta: string;
    goalText: string;
    progress: number;
  };
}

const SHORT_DATA: Record<Timeframe, LeaderboardDataset> = {
  'This Week': {
    rows: [
      {
        rank: 1,
        name: PEOPLE[0].name,
        meta: `${PEOPLE[0].degree} ${PEOPLE[0].year} · ${PEOPLE[0].branch}`,
        aura: '459',
      },
      {
        rank: 2,
        name: PEOPLE[1].name,
        meta: `${PEOPLE[1].degree} ${PEOPLE[1].year} · ${PEOPLE[1].branch}`,
        aura: '356.5',
      },
      {
        rank: 3,
        name: PEOPLE[2].name,
        meta: `${PEOPLE[2].degree} ${PEOPLE[2].year} · ${PEOPLE[2].branch}`,
        aura: '159',
      },
      {
        rank: 4,
        name: PEOPLE[3].name,
        meta: `${PEOPLE[3].degree} ${PEOPLE[3].year} · ${PEOPLE[3].branch}`,
        aura: '150',
      },
      {
        rank: 5,
        name: PEOPLE[4].name,
        meta: `${PEOPLE[4].degree} ${PEOPLE[4].year} · ${PEOPLE[4].branch}`,
        aura: '60.5',
      },
      {
        rank: 6,
        name: PEOPLE[5].name,
        meta: `${PEOPLE[5].degree} ${PEOPLE[5].year} · ${PEOPLE[5].branch}`,
        aura: '10',
      },
    ],
    you: {
      rank: '#7',
      aura: '128',
      delta: '↑ 2',
      goalText: '22 Aura away from Top 5',
      progress: 68,
    },
  },
  'This Month': {
    rows: [
      {
        rank: 1,
        name: PEOPLE[0].name,
        meta: `${PEOPLE[0].degree} ${PEOPLE[0].year} · ${PEOPLE[0].branch}`,
        aura: '1,420',
      },
      {
        rank: 2,
        name: PEOPLE[1].name,
        meta: `${PEOPLE[1].degree} ${PEOPLE[1].year} · ${PEOPLE[1].branch}`,
        aura: '1,180',
      },
      {
        rank: 3,
        name: PEOPLE[2].name,
        meta: `${PEOPLE[2].degree} ${PEOPLE[2].year} · ${PEOPLE[2].branch}`,
        aura: '690',
      },
      {
        rank: 4,
        name: PEOPLE[3].name,
        meta: `${PEOPLE[3].degree} ${PEOPLE[3].year} · ${PEOPLE[3].branch}`,
        aura: '540',
      },
      {
        rank: 5,
        name: PEOPLE[4].name,
        meta: `${PEOPLE[4].degree} ${PEOPLE[4].year} · ${PEOPLE[4].branch}`,
        aura: '320',
      },
      {
        rank: 6,
        name: PEOPLE[5].name,
        meta: `${PEOPLE[5].degree} ${PEOPLE[5].year} · ${PEOPLE[5].branch}`,
        aura: '195',
      },
    ],
    you: {
      rank: '#5',
      aura: '410',
      delta: '↑ 4',
      goalText: '130 Aura away from Top 3',
      progress: 78,
    },
  },
  'All Time': {
    rows: [
      {
        rank: 1,
        name: PEOPLE[0].name,
        meta: `${PEOPLE[0].degree} ${PEOPLE[0].year} · ${PEOPLE[0].branch}`,
        aura: '4,850',
      },
      {
        rank: 2,
        name: PEOPLE[1].name,
        meta: `${PEOPLE[1].degree} ${PEOPLE[1].year} · ${PEOPLE[1].branch}`,
        aura: '3,920',
      },
      {
        rank: 3,
        name: PEOPLE[2].name,
        meta: `${PEOPLE[2].degree} ${PEOPLE[2].year} · ${PEOPLE[2].branch}`,
        aura: '2,410',
      },
      {
        rank: 4,
        name: PEOPLE[3].name,
        meta: `${PEOPLE[3].degree} ${PEOPLE[3].year} · ${PEOPLE[3].branch}`,
        aura: '1,890',
      },
      {
        rank: 5,
        name: PEOPLE[4].name,
        meta: `${PEOPLE[4].degree} ${PEOPLE[4].year} · ${PEOPLE[4].branch}`,
        aura: '940',
      },
      {
        rank: 6,
        name: PEOPLE[5].name,
        meta: `${PEOPLE[5].degree} ${PEOPLE[5].year} · ${PEOPLE[5].branch}`,
        aura: '420',
      },
    ],
    you: {
      rank: '#4',
      aura: '1,150',
      delta: '↑ 6',
      goalText: 'Keep helping classmates to reach Top 3',
      progress: 86,
    },
  },
};

interface AuraLeaderboardProps {
  onViewCampus: () => void;
  onViewProfile: () => void;
  onClose?: () => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

function getRankBadgeStyle(rank: number) {
  if (rank === 1) return { bg: '#FEF3C7', text: '#B45309' };
  if (rank === 2) return { bg: '#F1F5F9', text: '#475569' };
  if (rank === 3) return { bg: '#F3E8FF', text: '#6D28D9' };
  return { bg: 'transparent', text: Colors.grey };
}

export function AuraLeaderboard({
  onViewCampus,
  onViewProfile,
  onClose,
}: AuraLeaderboardProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('This Week');
  const { hPad } = useResponsiveLayout();
  const data = SHORT_DATA[timeframe];

  return (
    <View style={[styles.card, { marginHorizontal: Math.min(hPad, 18) }]}>
      {/* Clean Header */}
      <View style={styles.header}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.title}>Aura Leaderboard</Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            Test Campus · Top contributors
          </Text>
        </View>

        <Pressable
          onPress={onViewCampus}
          style={({ pressed }) => [
            styles.campusBtn,
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            pressed && { opacity: 0.78 },
          ]}
        >
          <Text style={styles.campusBtnText}>Campus</Text>
        </Pressable>

        {onClose ? (
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeBtn,
              Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              pressed && { opacity: 0.75 },
            ]}
            accessibilityLabel="Close leaderboard"
          >
            <Icon name="x" size={16} color={PURPLE_CTA} />
          </Pressable>
        ) : null}
      </View>

      {/* Clean Timeframe Segmented Switch */}
      <View style={styles.switchTrack}>
        {(['This Week', 'This Month', 'All Time'] as const).map((tf) => {
          const active = timeframe === tf;
          return (
            <Pressable
              key={tf}
              onPress={() => setTimeframe(tf)}
              style={[
                styles.switchBtn,
                active && styles.switchBtnActive,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.switchText, active && styles.switchTextActive]}
              >
                {tf}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Ranked Students List */}
      <ScrollView
        style={styles.listScroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.listCard}>
          {data.rows.map((row, idx) => {
            const badge = getRankBadgeStyle(row.rank);
            const isLast = idx === data.rows.length - 1;
            return (
              <View
                key={`${timeframe}-${row.rank}`}
                style={[styles.row, !isLast && styles.rowDivider]}
              >
                <View style={[styles.rankNumBox, { backgroundColor: badge.bg }]}>
                  <Text style={[styles.rankNumText, { color: badge.text }]}>
                    {row.rank}
                  </Text>
                </View>

                <StudentAvatar
                  name={row.name}
                  size={36}
                  borderWidth={1.5}
                  borderColor={PURPLE_SOFT}
                />

                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.nameText} numberOfLines={1}>
                    {row.name}
                  </Text>
                  <Text style={styles.metaText} numberOfLines={1}>
                    {row.meta}
                  </Text>
                </View>

                <View style={styles.scoreCol}>
                  <Text style={styles.scoreNum}>{row.aura}</Text>
                  <Text style={styles.scoreUnit}>Aura</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Your Position Summary Card */}
      <Pressable
        onPress={onViewProfile}
        style={({ pressed }) => [
          styles.youCard,
          Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
          pressed && { opacity: 0.9 },
        ]}
      >
        <View style={styles.youTop}>
          <Text style={styles.youRank}>{data.you.rank}</Text>
          <Image
            source={APP_IMAGES.avatarAlok}
            fadeDuration={0}
            style={styles.youAvatar}
          />
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={styles.youNameRow}>
              <Text style={styles.youName}>Alok (You)</Text>
              <View style={styles.deltaBadge}>
                <Text style={styles.deltaText}>{data.you.delta}</Text>
              </View>
            </View>
            <Text style={styles.youGoal} numberOfLines={1}>
              {data.you.goalText}
            </Text>
          </View>
          <View style={styles.youRight}>
            <Text style={styles.youScore}>{data.you.aura}</Text>
            <Text style={styles.youProfLink}>Profile →</Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${data.you.progress}%` }]}
          />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    ...Shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 1,
  },
  campusBtn: {
    height: 30,
    paddingHorizontal: 11,
    borderRadius: 9,
    backgroundColor: PURPLE_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  campusBtnText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: PURPLE_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchTrack: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: Colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 3,
    marginTop: 14,
    ...Shadows.pill,
  },
  switchBtn: {
    flex: 1,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchBtnActive: {
    backgroundColor: PURPLE_SOFT,
  },
  switchText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  switchTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  listScroll: {
    maxHeight: 290,
    marginTop: 12,
  },
  listCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
  },
  rankNumBox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankNumText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
  },
  nameText: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  metaText: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    marginTop: 1,
  },
  scoreCol: {
    alignItems: 'flex-end',
  },
  scoreNum: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
    fontVariant: ['tabular-nums'],
  },
  scoreUnit: {
    fontSize: 10,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  youCard: {
    marginTop: 12,
    borderRadius: 14,
    backgroundColor: PURPLE_SOFT,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 12,
    gap: 9,
  },
  youTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  youRank: {
    fontSize: 15,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
    minWidth: 22,
  },
  youAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  youNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  youName: {
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  deltaBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
    backgroundColor: Colors.lg,
  },
  deltaText: {
    fontSize: 10.5,
    fontFamily: Fonts.displayBold,
    color: Colors.okText,
  },
  youGoal: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyMedium,
    color: '#5B21B6',
    marginTop: 1,
  },
  youRight: {
    alignItems: 'flex-end',
  },
  youScore: {
    fontSize: 14,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  youProfLink: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
    marginTop: 1,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#DDD6FE',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: PURPLE_CTA,
  },
});
