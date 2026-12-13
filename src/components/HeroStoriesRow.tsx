import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { EVENT_IMAGES, STUDENT_AVATARS } from '../data/mockData';
import { Colors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { Icon } from './Icon';

interface StoryItem {
  id: string;
  handle: string;
  avatar: ImageSourcePropType;
  poster?: ImageSourcePropType;
  isLive?: boolean;
  caption: string;
  timeAgo: string;
  eventId?: number;
}

const STORIES: StoryItem[] = [
  {
    id: 'stulo-live',
    handle: 'stulo.live',
    avatar: EVENT_IMAGES[0].thumb,
    poster: EVENT_IMAGES[0].poster,
    isLive: true,
    caption:
      'Hack Sprint 2.0 live check-in opens soon! 24H coding sprint & ₹25,000 prize pool.',
    timeAgo: 'LIVE',
    eventId: 0,
  },
  {
    id: 'diya-nair',
    handle: 'diya.nair',
    avatar: STUDENT_AVATARS['Diya Nair'],
    poster: EVENT_IMAGES[0].poster,
    caption:
      'Our 4-member squad just locked our Hack Sprint 2.0 passes. Looking for 1 UI designer!',
    timeAgo: '18m',
    eventId: 0,
  },
  {
    id: 'ai-society',
    handle: 'ai.society',
    avatar: EVENT_IMAGES[1].thumb,
    poster: EVENT_IMAGES[1].poster,
    caption:
      'AI on Campus demo notebooks & live speaker Q&A go live Mon 4:00 PM in Seminar Hall B.',
    timeAgo: '1h',
    eventId: 1,
  },
  {
    id: 'aarav-mehta',
    handle: 'aarav.mehta',
    avatar: STUDENT_AVATARS['Aarav Mehta'],
    poster: EVENT_IMAGES[4].poster,
    caption:
      'Campus Case Challenge 2026 case deck drops soon — grab your strategy team spot!',
    timeAgo: '2h',
    eventId: 4,
  },
  {
    id: 'cultural-fest',
    handle: 'cultural.fest',
    avatar: EVENT_IMAGES[2].thumb,
    poster: EVENT_IMAGES[2].poster,
    caption:
      'Soundcheck & stage lighting test for Cultural Night at Open Air Theatre!',
    timeAgo: '3h',
    eventId: 2,
  },
  {
    id: 'riya-patel',
    handle: 'riya.patel',
    avatar: STUDENT_AVATARS['Riya Patel'],
    poster: EVENT_IMAGES[3].poster,
    caption:
      'Quiz Society prelims countdown is on — free entry for 2-person campus teams!',
    timeAgo: '5h',
    eventId: 3,
  },
  {
    id: 'kabir-rao',
    handle: 'kabir.rao',
    avatar: STUDENT_AVATARS['Kabir Rao'],
    poster: EVENT_IMAGES[5].poster,
    caption:
      'Central Ground practice nets open for Inter-College Cricket Cup registrations.',
    timeAgo: '6h',
    eventId: 5,
  },
];

interface HeroStoriesRowProps {
  hPad: number;
  compact?: boolean;
  onOpenEvent: (eventId: number) => void;
  onToast: (msg: string) => void;
}

const CUTOUT_BG = '#1E0D4E';

export function HeroStoriesRow({
  hPad,
  compact = false,
  onOpenEvent,
}: HeroStoriesRowProps) {
  const [seenMap, setSeenMap] = useState<Record<string, boolean>>({});
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  const ringSize = compact ? 64 : 70;
  const ringRadius = ringSize / 2;
  const cutoutSize = ringSize - 5;
  const cutoutRadius = cutoutSize / 2;
  const avatarSize = ringSize - 10;
  const avatarRadius = avatarSize / 2;

  const handlePressStory = (item: StoryItem) => {
    setSeenMap((prev) => ({ ...prev, [item.id]: true }));
    setActiveStory(item);
  };

  return (
    <>
      <View style={[styles.wrap, { marginHorizontal: -hPad }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          contentContainerStyle={[
            styles.row,
            { paddingHorizontal: hPad },
          ]}
        >
          {STORIES.map((story) => {
            const isSeen = !!seenMap[story.id];
            const ringColors: [string, string, ...string[]] = story.isLive
              ? ['#38BDF8', '#8B5CF6', '#5B21B6']
              : ['#DDD6FE', '#A855F7', '#6D28D9', '#38BDF8'];

            return (
              <Pressable
                key={story.id}
                onPress={() => handlePressStory(story)}
                accessibilityRole="button"
                accessibilityLabel={story.handle}
                style={({ pressed }) => [
                  styles.storySlot,
                  { width: ringSize + 6 },
                  pressed && { opacity: 0.82 },
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                ]}
              >
                <View style={styles.avatarContainer}>
                  {!isSeen ? (
                    <LinearGradient
                      colors={ringColors}
                      start={{ x: 0, y: 1 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.gradientRing,
                        {
                          width: ringSize,
                          height: ringSize,
                          borderRadius: ringRadius,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.cutoutCircle,
                          {
                            width: cutoutSize,
                            height: cutoutSize,
                            borderRadius: cutoutRadius,
                          },
                        ]}
                      >
                        <Image
                          source={story.avatar}
                          fadeDuration={0}
                          resizeMode="cover"
                          style={{
                            width: avatarSize,
                            height: avatarSize,
                            borderRadius: avatarRadius,
                          }}
                        />
                      </View>
                    </LinearGradient>
                  ) : (
                    <View
                      style={[
                        styles.mutedRing,
                        {
                          width: ringSize,
                          height: ringSize,
                          borderRadius: ringRadius,
                          borderColor: 'rgba(255,255,255,0.28)',
                        },
                      ]}
                    >
                      <Image
                        source={story.avatar}
                        fadeDuration={0}
                        resizeMode="cover"
                        style={{
                          width: avatarSize,
                          height: avatarSize,
                          borderRadius: avatarRadius,
                        }}
                      />
                    </View>
                  )}

                  {story.isLive ? (
                    <View style={styles.liveBadge}>
                      <Ionicons name="radio" size={12} color="#FFFFFF" />
                    </View>
                  ) : null}
                </View>

                <Text numberOfLines={1} style={styles.handleText}>
                  {story.handle}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <Modal
        visible={!!activeStory}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveStory(null)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setActiveStory(null)}
        >
          {activeStory ? (
            <Pressable
              style={styles.storyCard}
              onPress={(ev) => ev.stopPropagation()}
            >
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>

              <View style={styles.storyHeader}>
                <Image
                  source={activeStory.avatar}
                  fadeDuration={0}
                  style={styles.storyHeaderAvatar}
                />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.storyHeaderHandle} numberOfLines={1}>
                    {activeStory.handle}
                  </Text>
                  <Text style={styles.storyHeaderTime}>
                    {activeStory.timeAgo}
                  </Text>
                </View>
                <Pressable
                  onPress={() => setActiveStory(null)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  accessibilityLabel="Close story"
                  style={styles.closeBtn}
                >
                  <Icon name="x" size={16} color={Colors.white} />
                </Pressable>
              </View>

              {activeStory.poster ? (
                <Image
                  source={activeStory.poster}
                  fadeDuration={0}
                  resizeMode="cover"
                  style={styles.storyMedia}
                />
              ) : null}

              <Text style={styles.storyCaption}>{activeStory.caption}</Text>

              {activeStory.eventId !== undefined ? (
                <Pressable
                  onPress={() => {
                    const targetId = activeStory.eventId!;
                    setActiveStory(null);
                    onOpenEvent(targetId);
                  }}
                  style={({ pressed }) => [
                    styles.storyCta,
                    pressed && { opacity: 0.85 },
                  ]}
                >
                  <Text style={styles.storyCtaText}>View Event Details</Text>
                  <Icon name="arrow" size={15} color="#170936" />
                </Pressable>
              ) : null}
            </Pressable>
          ) : null}
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingTop: 6,
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  storySlot: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientRing: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cutoutCircle: {
    backgroundColor: CUTOUT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mutedRing: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadge: {
    position: 'absolute',
    bottom: 1,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#7C3AED',
    borderWidth: 2,
    borderColor: CUTOUT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleText: {
    marginTop: 5,
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: '#FFFFFF',
    textAlign: 'center',
    maxWidth: '100%',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(11, 5, 29, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  storyCard: {
    width: '100%',
    maxWidth: 350,
    borderRadius: 22,
    backgroundColor: '#1B0C45',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    padding: 16,
    gap: 12,
  },
  progressTrack: {
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.22)',
    overflow: 'hidden',
  },
  progressFill: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  storyHeaderAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  storyHeaderHandle: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  storyHeaderTime: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: '#C4B5FD',
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyMedia: {
    width: '100%',
    height: 180,
    borderRadius: 14,
  },
  storyCaption: {
    fontSize: 13.5,
    lineHeight: 19,
    fontFamily: Fonts.bodyMedium,
    color: '#F3E8FF',
  },
  storyCta: {
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  storyCtaText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: '#170936',
  },
});
