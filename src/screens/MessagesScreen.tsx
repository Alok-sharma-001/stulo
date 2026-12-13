import React, { useEffect, useMemo, useState } from 'react';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChatThreadView } from '../components/ChatThreadView';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { FadeInView } from '../components/Motion';
import { StudentAvatar } from '../components/StudentAvatar';
import { INITIAL_CHATS } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { ChatAttachment, ChatThread, ScreenName } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

interface MessagesScreenProps {
  onNavigate: (screen: ScreenName) => void;
  onThreadOpenChange?: (open: boolean) => void;
}

type MessageFilter = 'all' | 'unread' | 'files';

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const LAVENDER_BG = '#EDE9FE';

interface AvatarTone {
  bg: string;
  ring: string;
}

const AVATAR_TONES: AvatarTone[] = [
  { bg: '#C6F0D8', ring: PURPLE_CTA },
  { bg: '#FCD5CE', ring: '#C2703E' },
  { bg: '#E9D5FF', ring: PURPLE_CTA },
  { bg: '#FDE68A', ring: PURPLE_CTA },
  { bg: '#BFDBFE', ring: PURPLE_CTA },
];

const NAME_TONE_INDEX: Record<string, number> = {
  'diya nair': 0,
  'kabir rao': 1,
  'riya patel': 2,
  'aarav mehta': 3,
  'ishaan verma': 4,
};

function getToneForName(name: string, fallbackIndex = 0): AvatarTone {
  const idx = NAME_TONE_INDEX[name.trim().toLowerCase()];
  if (idx !== undefined) return AVATAR_TONES[idx];
  return AVATAR_TONES[Math.abs(fallbackIndex) % AVATAR_TONES.length];
}

export function MessagesScreen({
  onNavigate,
  onThreadOpenChange,
}: MessagesScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad } = useResponsiveLayout();
  const [tab, setTab] = useState<'Chats' | 'Requests'>('Chats');
  const [search, setSearch] = useState('');
  const [msgFilter, setMsgFilter] = useState<MessageFilter>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [chats, setChats] = useState<ChatThread[]>(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    onThreadOpenChange?.(activeChatId !== null);
  }, [activeChatId, onThreadOpenChange]);

  const filteredChats = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chats.filter((c) => {
      if (msgFilter === 'unread' && c.unread === 0) return false;
      if (msgFilter === 'files' && !c.messages.some((m) => m.attachment)) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q)
      );
    });
  }, [chats, search, msgFilter]);

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null;

  const openThread = (id: string) => {
    setActiveChatId(id);
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  };

  const handleSendMessage = (text: string, attachment?: ChatAttachment) => {
    if (!activeChat) return;
    const summaryText = attachment
      ? attachment.kind === 'audio'
        ? `🎤 ${text}`
        : attachment.kind === 'image'
        ? `📷 ${attachment.name}`
        : `📎 ${attachment.name}`
      : text;
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              lastMessage: summaryText,
              time: 'Just now',
              messages: [
                ...c.messages,
                {
                  id: String(Date.now()),
                  fromMe: true,
                  text,
                  time: 'Just now',
                  attachment,
                },
              ],
            }
          : c
      )
    );
  };

  if (activeChat) {
    const tone = getToneForName(activeChat.name, activeChat.colorIndex);
    return (
      <ChatThreadView
        chat={activeChat}
        avatarBg={tone.bg}
        onBack={() => setActiveChatId(null)}
        onSendMessage={handleSendMessage}
      />
    );
  }

  return (
    <View style={styles.outerWrap}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Clean White Top Search + Filter Header */}
        <View
          style={[
            styles.topHeaderZone,
            { paddingTop: insets.top + 14, paddingHorizontal: hPad },
          ]}
        >
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Icon name="search" size={18} color={Colors.grey} />
              <TextInput
                style={[
                  styles.searchInput,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                placeholder="Search people or messages"
                placeholderTextColor={Colors.grey}
                value={search}
                onChangeText={setSearch}
              />
            </View>

            <Pressable
              onPress={() => setFilterOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Filter messages"
              style={({ pressed }) => [
                styles.filterSideBtn,
                msgFilter !== 'all' && styles.filterSideBtnActive,
                pressed && { opacity: 0.85 },
                Platform.OS === 'web' &&
                  ({ outlineStyle: 'none' } as ViewStyle),
              ]}
            >
              <Icon name="sliders" size={19} color={PURPLE_CTA} />
              {msgFilter !== 'all' && <View style={styles.filterActiveDot} />}
            </Pressable>
          </View>
        </View>

        {/* Clean White Body */}
        <View
          style={[
            styles.whiteSheet,
            { paddingBottom: 112 + insets.bottom, paddingHorizontal: hPad },
          ]}
        >
          {/* Segmented Pill Switch: Chats | Requests */}
          <View style={styles.segTrack}>
            {(['Chats', 'Requests'] as const).map((t) => {
              const active = tab === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setTab(t)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  style={[
                    styles.segOption,
                    active && styles.segOptionActive,
                    Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <Text
                    style={[
                      styles.segText,
                      active && styles.segTextActive,
                    ]}
                  >
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {tab === 'Chats' ? (
            filteredChats.length ? (
              <View style={styles.chatList}>
                {filteredChats.map((c, idx) => {
                  const tone = getToneForName(c.name, c.colorIndex || idx);
                  const isUnread = c.unread > 0;
                  return (
                    <FadeInView key={c.id} delay={idx * 45}>
                      <Pressable
                        onPress={() => openThread(c.id)}
                        accessibilityRole="button"
                        accessibilityLabel={`Open chat with ${c.name}`}
                        style={({ pressed }) => [
                          styles.chatRow,
                          isUnread && styles.chatRowUnread,
                          pressed && { opacity: 0.85 },
                          Platform.OS === 'web' &&
                            ({ outlineStyle: 'none' } as ViewStyle),
                        ]}
                      >
                        <StudentAvatar
                          name={c.name}
                          size={46}
                          borderWidth={1.5}
                          borderColor={LAVENDER_BG}
                          fallbackBg={tone.bg}
                        />

                        <View style={styles.chatMidCol}>
                          <View style={styles.chatTopRow}>
                            <Text style={styles.chatName} numberOfLines={1}>
                              {c.name}
                            </Text>
                            <Text style={styles.chatTime}>{c.time}</Text>
                          </View>

                          <View style={styles.chatBottomRow}>
                            <Text
                              style={[
                                styles.chatPreview,
                                isUnread && styles.chatPreviewUnread,
                              ]}
                              numberOfLines={1}
                            >
                              {c.lastMessage}
                            </Text>
                            {isUnread ? (
                              <View style={styles.unreadCircleBadge}>
                                <Text style={styles.unreadBadgeText}>
                                  {c.unread}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                        </View>
                      </Pressable>
                    </FadeInView>
                  );
                })}
              </View>
            ) : (
              <View style={{ marginTop: 18 }}>
                <EmptyState
                  icon="search"
                  title="No matching chats"
                  subtitle="Try searching with a different name or keyword."
                />
              </View>
            )
          ) : (
            <View style={{ marginTop: 18 }}>
              <EmptyState
                icon="msg"
                title="No message requests"
                subtitle="Requests from students outside your campus network appear here."
                ctaLabel="Find people"
                onCtaPress={() => onNavigate('comm')}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Filter Messages Modal */}
      <Modal
        visible={filterOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setFilterOpen(false)}
        >
          <Pressable
            style={styles.modalCard}
            onPress={(ev) => ev.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Messages</Text>
              <Pressable
                onPress={() => setFilterOpen(false)}
                style={[
                  styles.modalCloseBtn,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
                accessibilityLabel="Close filter messages"
              >
                <Icon name="x" size={16} color={PURPLE_CTA} />
              </Pressable>
            </View>

            <View style={styles.modalList}>
              {(
                [
                  {
                    key: 'all',
                    label: 'All Messages',
                    desc: 'Show all recent conversations',
                  },
                  {
                    key: 'unread',
                    label: 'Unread Only',
                    desc: 'Only chats with unread replies',
                  },
                  {
                    key: 'files',
                    label: 'With Attachments',
                    desc: 'Chats containing photos or documents',
                  },
                ] as const
              ).map((opt, idx, arr) => {
                const selected = msgFilter === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => {
                      setMsgFilter(opt.key);
                      setFilterOpen(false);
                    }}
                    style={({ pressed }) => [
                      styles.modalRow,
                      idx < arr.length - 1 && styles.modalRowDivider,
                      selected && { backgroundColor: '#F5F3FF' },
                      pressed && { backgroundColor: '#FAF9FE' },
                    ]}
                  >
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        style={[
                          styles.chatName,
                          selected && { color: PURPLE_CTA },
                        ]}
                      >
                        {opt.label}
                      </Text>
                      <Text style={styles.chatHeaderSub}>{opt.desc}</Text>
                    </View>
                    {selected && (
                      <Icon name="check" size={16} color={PURPLE_CTA} />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topHeaderZone: {
    backgroundColor: Colors.white,
    paddingBottom: 14,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchBox: {
    flex: 1,
    height: 46,
    borderRadius: 4,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: '#1E1B4B',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 13,
    shadowColor: '#0B0B0B',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 0,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
    paddingVertical: 0,
  },
  filterSideBtn: {
    width: 48,
    height: 46,
    borderRadius: 4,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#0B0B0B',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 0,
    elevation: 3,
  },
  filterSideBtnActive: {
    backgroundColor: LAVENDER_BG,
    borderColor: PURPLE_CTA,
  },
  filterActiveDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.magentaStart,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: 2,
    minHeight: 460,
  },
  segTrack: {
    flexDirection: 'row',
    height: 44,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 22,
    padding: 3,
    ...Shadows.pill,
  },
  segOption: {
    flex: 1,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segOptionActive: {
    backgroundColor: LAVENDER_BG,
  },
  segText: {
    fontSize: 13.5,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  segTextActive: {
    color: PURPLE_CTA,
    fontFamily: Fonts.displayBold,
  },
  chatList: {
    marginTop: 14,
    gap: 4,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 22,
  },
  chatRowUnread: {
    backgroundColor: LAVENDER_BG,
  },
  chatMidCol: {
    flex: 1,
    minWidth: 0,
  },
  chatTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  chatName: {
    flex: 1,
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  chatTime: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  chatBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 3,
  },
  chatPreview: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  chatPreviewUnread: {
    color: '#374151',
    fontFamily: Fonts.bodyMedium,
  },
  unreadCircleBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadBadgeText: {
    color: Colors.white,
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
  },
  chatHeaderSub: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAE7F2',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 16.5,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  modalCloseBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalList: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    overflow: 'hidden',
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  modalRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F9',
  },
});
