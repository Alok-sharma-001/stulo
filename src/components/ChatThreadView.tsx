import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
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
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { APP_IMAGES } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { ChatAttachment, ChatMessage, ChatThread } from '../types';
import { Icon } from './Icon';
import { AnimatedPressable, FadeInView } from './Motion';
import { StudentAvatar } from './StudentAvatar';

interface ChatThreadViewProps {
  chat: ChatThread;
  avatarBg: string;
  onBack: () => void;
  onSendMessage: (text: string, attachment?: ChatAttachment) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const LAVENDER_BG = '#EDE9FE';

const EMOJI_LIST = [
  '😀',
  '😂',
  '😍',
  '🔥',
  '🚀',
  '👏',
  '🎉',
  '💡',
  '🤝',
  '📚',
  '💯',
  '✅',
] as const;

const CAMPUS_STICKERS = [
  "Let's team up 🤝",
  'Sending notes 📄',
  'On my way 🏃',
  'See you there! ⭐',
] as const;

const QUICK_REPLIES = [
  "Let's team up! 🚀",
  'Sending the notes 📄',
  'Meet at Seminar Hall',
] as const;

function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '12 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  if (parts.length < 2) return 'FILE';
  return parts[parts.length - 1].slice(0, 4).toUpperCase();
}

function pickDeviceFile(
  accept: string,
  onPicked: (attachment: ChatAttachment) => void
) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    onPicked({
      kind: accept.startsWith('image') ? 'image' : 'doc',
      name: accept.startsWith('image')
        ? 'Campus_Event_Poster.jpg'
        : 'HackSprint_Brief_v2.pdf',
      size: accept.startsWith('image') ? '840 KB' : '1.4 MB',
      ext: accept.startsWith('image') ? 'JPG' : 'PDF',
    });
    return;
  }

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = accept;
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    const isImage = file.type.startsWith('image/');
    const objectUrl =
      typeof URL !== 'undefined' && URL.createObjectURL
        ? URL.createObjectURL(file)
        : undefined;
    onPicked({
      kind: isImage ? 'image' : 'doc',
      name: file.name,
      size: formatFileSize(file.size),
      uri: objectUrl,
      ext: getFileExtension(file.name),
    });
  };
  input.click();
}

function ChatWallpaperPattern() {
  return (
    <View style={styles.wallpaperWrap} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice">
        {[
          { x: 36, y: 48 },
          { x: 186, y: 74 },
          { x: 302, y: 44 },
          { x: 96, y: 162 },
          { x: 248, y: 184 },
          { x: 42, y: 274 },
          { x: 172, y: 298 },
          { x: 308, y: 278 },
          { x: 108, y: 392 },
          { x: 256, y: 416 },
        ].map((pos, idx) => (
          <React.Fragment key={idx}>
            <Rect
              x={pos.x}
              y={pos.y}
              width={22}
              height={16}
              rx={6}
              stroke="rgba(59, 25, 140, 0.055)"
              strokeWidth={1.3}
              fill="none"
            />
            <Circle
              cx={pos.x + 36}
              cy={pos.y - 12}
              r={4.5}
              stroke="rgba(109, 40, 217, 0.055)"
              strokeWidth={1.3}
              fill="none"
            />
            <Path
              d={`M${pos.x - 16} ${pos.y + 28} L${pos.x - 12} ${pos.y + 22} L${pos.x - 8} ${pos.y + 28}`}
              stroke="rgba(59, 25, 140, 0.045)"
              strokeWidth={1.3}
              fill="none"
              strokeLinecap="round"
            />
          </React.Fragment>
        ))}
      </Svg>
    </View>
  );
}

export function ChatThreadView({
  chat,
  avatarBg,
  onBack,
  onSendMessage,
}: ChatThreadViewProps) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const [draft, setDraft] = useState('');
  const [trayMode, setTrayMode] = useState<'none' | 'attach' | 'emoji'>('none');
  const [pendingAttachment, setPendingAttachment] =
    useState<ChatAttachment | null>(null);
  const [sharedOpen, setSharedOpen] = useState(false);
  const [playingMsgId, setPlayingMsgId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const sharedAttachments = useMemo(
    () =>
      chat.messages
        .filter((m): m is ChatMessage & { attachment: ChatAttachment } =>
          Boolean(m.attachment)
        )
        .map((m) => ({ id: m.id, time: m.time, ...m.attachment })),
    [chat.messages]
  );

  useEffect(() => {
    if (!statusNotice) return;
    const t = setTimeout(() => setStatusNotice(null), 2400);
    return () => clearTimeout(t);
  }, [statusNotice]);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [chat.messages.length, trayMode, pendingAttachment]);

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
  };

  const handleSend = () => {
    const clean = draft.trim();
    if (!clean && !pendingAttachment) return;
    const fallbackLabel = pendingAttachment
      ? pendingAttachment.kind === 'image'
        ? `Sent photo · ${pendingAttachment.name}`
        : `Sent file · ${pendingAttachment.name}`
      : '';
    onSendMessage(clean || fallbackLabel, pendingAttachment ?? undefined);
    setDraft('');
    setPendingAttachment(null);
    setTrayMode('none');
  };

  const handleQuickSend = (text: string, attachment?: ChatAttachment) => {
    onSendMessage(text, attachment);
    setTrayMode('none');
  };

  const handleStageAttachment = (att: ChatAttachment) => {
    setPendingAttachment(att);
    setTrayMode('none');
  };

  const renderAttachmentCard = (att: ChatAttachment, fromMe: boolean) => {
    if (att.kind === 'image') {
      const source = att.uri ? { uri: att.uri } : APP_IMAGES.heroCampus;
      return (
        <Pressable
          onPress={() => showNotice(`Previewing ${att.name}`)}
          style={styles.imgAttachWrap}
        >
          <Image
            source={source}
            fadeDuration={0}
            resizeMode="cover"
            style={styles.imgAttachThumb}
          />
          <View style={styles.imgAttachMeta}>
            <Ionicons
              name="image-outline"
              size={12}
              color={fromMe ? '#EDE9FE' : PURPLE_CTA}
            />
            <Text
              numberOfLines={1}
              style={[
                styles.imgAttachName,
                { color: fromMe ? Colors.white : DARK_INK },
              ]}
            >
              {att.name}
            </Text>
          </View>
        </Pressable>
      );
    }

    if (att.kind === 'audio') {
      const isPlaying = playingMsgId === att.name;
      return (
        <Pressable
          onPress={() => setPlayingMsgId(isPlaying ? null : att.name)}
          style={[
            styles.audioCard,
            fromMe ? styles.attachSurfaceMe : styles.attachSurfaceThem,
          ]}
        >
          <View
            style={[
              styles.audioPlayBtn,
              { backgroundColor: fromMe ? Colors.white : PURPLE_CTA },
            ]}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={14}
              color={fromMe ? PURPLE_CTA : Colors.white}
            />
          </View>
          <View style={styles.waveRow}>
            {[8, 14, 20, 12, 18, 22, 10, 16, 13, 19, 9].map((h, i) => (
              <View
                key={i}
                style={[
                  styles.waveBar,
                  {
                    height: h,
                    backgroundColor: fromMe
                      ? isPlaying && i < 6
                        ? '#FACC15'
                        : 'rgba(255,255,255,0.65)'
                      : isPlaying && i < 6
                      ? PURPLE_CTA
                      : '#C4B5FD',
                  },
                ]}
              />
            ))}
          </View>
          <Text
            style={[
              styles.audioDur,
              { color: fromMe ? '#EDE9FE' : PURPLE_CTA },
            ]}
          >
            {att.size ?? '0:08'}
          </Text>
        </Pressable>
      );
    }

    return (
      <Pressable
        onPress={() => {
          if (Platform.OS === 'web' && att.uri && typeof window !== 'undefined') {
            window.open(att.uri, '_blank', 'noopener,noreferrer');
          } else {
            showNotice(`Opened ${att.name} (${att.size ?? 'PDF'})`);
          }
        }}
        style={[
          styles.docCard,
          fromMe ? styles.attachSurfaceMe : styles.attachSurfaceThem,
        ]}
      >
        <View
          style={[
            styles.docExtBadge,
            { backgroundColor: fromMe ? Colors.white : LAVENDER_BG },
          ]}
        >
          <Text style={styles.docExtText}>{att.ext ?? 'DOC'}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            numberOfLines={1}
            style={[
              styles.docName,
              { color: fromMe ? Colors.white : DARK_INK },
            ]}
          >
            {att.name}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.docMeta,
              { color: fromMe ? 'rgba(255,255,255,0.78)' : Colors.grey },
            ]}
          >
            {att.size ?? 'File'} · Tap to view
          </Text>
        </View>
        <Ionicons
          name="download-outline"
          size={16}
          color={fromMe ? '#EDE9FE' : PURPLE_CTA}
        />
      </Pressable>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.threadContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Rich Chat Header */}
      <View style={[styles.chatHeader, { paddingTop: insets.top + 10 }]}>
        <AnimatedPressable
          style={styles.headerCircleBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          onPress={onBack}
          accessibilityLabel="Back to chats"
        >
          <Icon name="back" size={19} color={PURPLE_CTA} />
        </AnimatedPressable>

        <View style={styles.headerAvatarWrap}>
          <StudentAvatar
            name={chat.name}
            size={40}
            borderWidth={1.5}
            borderColor={LAVENDER_BG}
            fallbackBg={avatarBg}
          />
          {chat.online ? <View style={styles.headerOnlineDot} /> : null}
        </View>

        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.chatHeaderName} numberOfLines={1}>
            {chat.name}
          </Text>
          <Text style={styles.chatHeaderSub} numberOfLines={1}>
            {chat.online ? 'Online now · ' : ''}
            {chat.subtitle}
          </Text>
        </View>

        <Pressable
          onPress={() => setSharedOpen((prev) => !prev)}
          accessibilityLabel="Shared files"
          style={({ pressed }) => [
            styles.headerActionPill,
            sharedOpen && styles.headerActionPillActive,
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
            pressed && { opacity: 0.8 },
          ]}
        >
          <Ionicons name="folder-open-outline" size={15} color={PURPLE_CTA} />
          <Text style={styles.headerActionCount}>{sharedAttachments.length}</Text>
        </Pressable>
      </View>

      {/* Collapsible Shared Files Drawer */}
      {sharedOpen ? (
        <View style={styles.sharedDrawer}>
          <View style={styles.sharedHeadRow}>
            <Text style={styles.sharedTitle}>
              Shared Files & Documents ({sharedAttachments.length})
            </Text>
            <Pressable onPress={() => setSharedOpen(false)}>
              <Text style={styles.sharedClose}>Close</Text>
            </Pressable>
          </View>
          {sharedAttachments.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.sharedRow}
            >
              {sharedAttachments.map((file) => (
                <Pressable
                  key={file.id}
                  onPress={() => showNotice(`Opened ${file.name}`)}
                  style={styles.sharedChip}
                >
                  <Ionicons
                    name={
                      file.kind === 'image'
                        ? 'image-outline'
                        : file.kind === 'audio'
                        ? 'mic-outline'
                        : 'document-text-outline'
                    }
                    size={15}
                    color={PURPLE_CTA}
                  />
                  <Text numberOfLines={1} style={styles.sharedChipName}>
                    {file.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.sharedEmpty}>
              No files yet — tap the paperclip below to share PDFs, notes, or photos.
            </Text>
          )}
        </View>
      ) : null}

      {/* Inline Status Notice Toast */}
      {statusNotice ? (
        <View style={styles.inlineNotice}>
          <Ionicons name="information-circle" size={15} color={PURPLE_CTA} />
          <Text style={styles.inlineNoticeText}>{statusNotice}</Text>
        </View>
      ) : null}

      {/* Message Stream with Subtle Lavender Wallpaper */}
      <View style={styles.canvasWrap}>
        <ChatWallpaperPattern />
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.chatMessages}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.dateDivider}>
            <Text style={styles.dateDividerText}>Today</Text>
          </View>

          {chat.messages.map((m, idx) => (
            <FadeInView key={m.id} delay={Math.min(idx * 35, 180)} distance={8}>
              {m.fromMe ? (
                <LinearGradient
                  colors={[PURPLE_CTA, '#6D28D9']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.bubble, styles.bubbleMe]}
                >
                  {m.attachment ? renderAttachmentCard(m.attachment, true) : null}
                  {m.text ? (
                    <Text style={[styles.bubbleText, styles.bubbleTextMe]}>
                      {m.text}
                    </Text>
                  ) : null}
                  <View style={styles.metaFooter}>
                    <Text
                      style={[
                        styles.bubbleTime,
                        { color: 'rgba(255,255,255,0.78)' },
                      ]}
                    >
                      {m.time}
                    </Text>
                    <Ionicons
                      name="checkmark-done"
                      size={13}
                      color="rgba(255,255,255,0.85)"
                    />
                  </View>
                </LinearGradient>
              ) : (
                <View style={[styles.bubble, styles.bubbleThem]}>
                  {m.attachment ? renderAttachmentCard(m.attachment, false) : null}
                  {m.text ? (
                    <Text style={[styles.bubbleText, styles.bubbleTextThem]}>
                      {m.text}
                    </Text>
                  ) : null}
                  <Text style={styles.bubbleTime}>{m.time}</Text>
                </View>
              )}
            </FadeInView>
          ))}
        </ScrollView>
      </View>

      {/* Bottom Dock: Quick Replies, Trays, Staged File, & Modern Composer */}
      <View
        style={[
          styles.bottomDock,
          { paddingBottom: Math.max(insets.bottom, 10) },
        ]}
      >
        {/* Attachment Upload Tray */}
        {trayMode === 'attach' ? (
          <View style={styles.trayCard}>
            <View style={styles.trayTopRow}>
              <Text style={styles.trayTitle}>Upload Files & Documents</Text>
              <Pressable onPress={() => setTrayMode('none')}>
                <Ionicons name="close" size={18} color={Colors.grey} />
              </Pressable>
            </View>

            <Pressable
              onPress={() =>
                pickDeviceFile(
                  '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip,image/*',
                  handleStageAttachment
                )
              }
              style={({ pressed }) => [
                styles.uploadDropZone,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.85 },
              ]}
            >
              <View style={styles.uploadDropIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={20}
                  color={PURPLE_CTA}
                />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.uploadDropTitle}>
                  Choose file from device
                </Text>
                <Text style={styles.uploadDropSub}>
                  PDF, Docs, Slides, ZIP, or Photos
                </Text>
              </View>
              <View style={styles.browsePill}>
                <Text style={styles.browsePillText}>Upload</Text>
              </View>
            </Pressable>

            <View style={styles.attachQuickGrid}>
              <Pressable
                onPress={() =>
                  handleStageAttachment({
                    kind: 'doc',
                    name: 'HackSprint_Pitch_Deck.pdf',
                    size: '2.1 MB',
                    ext: 'PDF',
                  })
                }
                style={({ pressed }) => [
                  styles.attachTile,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View style={[styles.attachTileIcon, { backgroundColor: '#EDE9FE' }]}>
                  <Ionicons name="document-text-outline" size={18} color={PURPLE_CTA} />
                </View>
                <Text style={styles.attachTileLabel}>Pitch PDF</Text>
              </Pressable>

              <Pressable
                onPress={() =>
                  pickDeviceFile('image/*', handleStageAttachment)
                }
                style={({ pressed }) => [
                  styles.attachTile,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View style={[styles.attachTileIcon, { backgroundColor: '#DCFCE7' }]}>
                  <Ionicons name="image-outline" size={18} color="#15803D" />
                </View>
                <Text style={styles.attachTileLabel}>Photo</Text>
              </Pressable>

              <Pressable
                onPress={() =>
                  handleStageAttachment({
                    kind: 'doc',
                    name: 'DBMS_Unit3_Notes.docx',
                    size: '480 KB',
                    ext: 'DOCX',
                  })
                }
                style={({ pressed }) => [
                  styles.attachTile,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View style={[styles.attachTileIcon, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="reader-outline" size={18} color="#B45309" />
                </View>
                <Text style={styles.attachTileLabel}>Notes Doc</Text>
              </Pressable>

              <Pressable
                onPress={() =>
                  handleQuickSend('Meet me near Main Auditorium · Gate 2 📍')
                }
                style={({ pressed }) => [
                  styles.attachTile,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View style={[styles.attachTileIcon, { backgroundColor: '#FFE4E6' }]}>
                  <Ionicons name="location-outline" size={18} color="#BE123C" />
                </View>
                <Text style={styles.attachTileLabel}>Campus Pin</Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {/* Smile / Emoji & Campus Sticker Tray */}
        {trayMode === 'emoji' ? (
          <View style={styles.trayCard}>
            <View style={styles.trayTopRow}>
              <Text style={styles.trayTitle}>Emojis & Quick Stickers</Text>
              <Pressable onPress={() => setTrayMode('none')}>
                <Ionicons name="close" size={18} color={Colors.grey} />
              </Pressable>
            </View>
            <View style={styles.emojiGrid}>
              {EMOJI_LIST.map((em) => (
                <Pressable
                  key={em}
                  onPress={() => setDraft((prev) => `${prev}${em}`)}
                  style={({ pressed }) => [
                    styles.emojiCell,
                    pressed && { backgroundColor: LAVENDER_BG },
                  ]}
                >
                  <Text style={styles.emojiGlyph}>{em}</Text>
                </Pressable>
              ))}
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.stickerRow}
            >
              {CAMPUS_STICKERS.map((st) => (
                <Pressable
                  key={st}
                  onPress={() => handleQuickSend(st)}
                  style={({ pressed }) => [
                    styles.stickerPill,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text style={styles.stickerText}>{st}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        ) : null}

        {/* Quick Reply Suggestions Strip (when trays are closed and nothing staged) */}
        {trayMode === 'none' && !pendingAttachment ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickReplyRow}
          >
            {QUICK_REPLIES.map((qr) => (
              <Pressable
                key={qr}
                onPress={() => handleQuickSend(qr)}
                style={({ pressed }) => [
                  styles.quickReplyPill,
                  Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={styles.quickReplyText}>{qr}</Text>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        {/* Staged Pending Attachment Preview */}
        {pendingAttachment ? (
          <View style={styles.stagedRow}>
            <Ionicons
              name={
                pendingAttachment.kind === 'image'
                  ? 'image-outline'
                  : 'document-text-outline'
              }
              size={16}
              color={PURPLE_CTA}
            />
            <Text numberOfLines={1} style={styles.stagedName}>
              {pendingAttachment.name}
            </Text>
            <Text style={styles.stagedSize}>{pendingAttachment.size}</Text>
            <Pressable
              onPress={() => setPendingAttachment(null)}
              accessibilityLabel="Remove attachment"
            >
              <Ionicons name="close-circle" size={18} color={Colors.grey} />
            </Pressable>
          </View>
        ) : null}

        {/* Unified Composer Bar */}
        <View style={styles.composerRow}>
          <View style={styles.inputPill}>
            <Pressable
              onPress={() =>
                setTrayMode((m) => (m === 'attach' ? 'none' : 'attach'))
              }
              accessibilityLabel="Attach files and documents"
              style={({ pressed }) => [
                styles.pillIconBtn,
                trayMode === 'attach' && styles.pillIconBtnActive,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.75 },
              ]}
            >
              <Ionicons
                name="attach"
                size={20}
                color={trayMode === 'attach' ? PURPLE_CTA : Colors.grey}
              />
            </Pressable>

            <Pressable
              onPress={() =>
                setTrayMode((m) => (m === 'emoji' ? 'none' : 'emoji'))
              }
              accessibilityLabel="Emojis and stickers"
              style={({ pressed }) => [
                styles.pillIconBtn,
                trayMode === 'emoji' && styles.pillIconBtnActive,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.75 },
              ]}
            >
              <Ionicons
                name="happy-outline"
                size={20}
                color={trayMode === 'emoji' ? PURPLE_CTA : Colors.grey}
              />
            </Pressable>

            <TextInput
              style={[
                styles.composerInput,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
              ]}
              placeholder="Type a message..."
              placeholderTextColor={Colors.grey}
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={handleSend}
            />

            <Pressable
              onPress={() => pickDeviceFile('image/*', handleStageAttachment)}
              accessibilityLabel="Upload photo"
              style={({ pressed }) => [
                styles.pillIconBtn,
                Platform.OS === 'web' && ({ outlineStyle: 'none' } as ViewStyle),
                pressed && { opacity: 0.75 },
              ]}
            >
              <Ionicons name="camera-outline" size={19} color={Colors.grey} />
            </Pressable>
          </View>

          <AnimatedPressable
            style={[
              styles.sendCircleBtn,
              !(draft.trim() || pendingAttachment) && styles.sendCircleBtnIdle,
            ]}
            onPress={handleSend}
            accessibilityLabel="Send message"
          >
            <Icon
              name="send"
              size={17}
              color={draft.trim() || pendingAttachment ? Colors.white : PURPLE_CTA}
            />
          </AnimatedPressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  threadContainer: {
    flex: 1,
    backgroundColor: '#F6F4FC',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingBottom: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
  },
  headerCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarWrap: {
    position: 'relative',
  },
  headerOnlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  chatHeaderName: {
    fontSize: 15.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  chatHeaderSub: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  headerActionPill: {
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 18,
    backgroundColor: LAVENDER_BG,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerActionPillActive: {
    borderWidth: 1,
    borderColor: PURPLE_CTA,
  },
  headerActionCount: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  sharedDrawer: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7F2',
    paddingHorizontal: 16,
    paddingVertical: 11,
    gap: 8,
  },
  sharedHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sharedTitle: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  sharedClose: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
  },
  sharedRow: {
    gap: 8,
  },
  sharedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: LAVENDER_BG,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    maxWidth: 190,
  },
  sharedChipName: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
    flexShrink: 1,
  },
  sharedEmpty: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  inlineNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: LAVENDER_BG,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD6FE',
  },
  inlineNoticeText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
  },
  canvasWrap: {
    flex: 1,
    position: 'relative',
  },
  wallpaperWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  chatMessages: {
    padding: 16,
    gap: 10,
    paddingBottom: 18,
  },
  dateDivider: {
    alignSelf: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 4,
    ...Shadows.pill,
  },
  dateDividerText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
  },
  bubble: {
    maxWidth: '82%',
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 18,
    gap: 6,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    borderBottomLeftRadius: 4,
    ...Shadows.pill,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.bodyRegular,
  },
  bubbleTextMe: {
    color: Colors.white,
  },
  bubbleTextThem: {
    color: DARK_INK,
  },
  metaFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  bubbleTime: {
    fontSize: 10,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    alignSelf: 'flex-end',
  },
  attachSurfaceMe: {
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  attachSurfaceThem: {
    backgroundColor: '#F4F2FA',
    borderWidth: 1,
    borderColor: '#EAE7F2',
  },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderRadius: 12,
    padding: 9,
    minWidth: 200,
  },
  docExtBadge: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docExtText: {
    fontSize: 10,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
  },
  docName: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
  },
  docMeta: {
    fontSize: 10.5,
    fontFamily: Fonts.bodyRegular,
    marginTop: 1,
  },
  imgAttachWrap: {
    gap: 5,
  },
  imgAttachThumb: {
    width: 210,
    height: 138,
    borderRadius: 12,
    backgroundColor: LAVENDER_BG,
  },
  imgAttachMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  imgAttachName: {
    fontSize: 11.5,
    fontFamily: Fonts.bodyMedium,
    flexShrink: 1,
  },
  audioCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minWidth: 188,
  },
  audioPlayBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  waveBar: {
    width: 3,
    borderRadius: 1.5,
  },
  audioDur: {
    fontSize: 11,
    fontFamily: Fonts.displayBold,
  },
  bottomDock: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
    paddingTop: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  trayCard: {
    backgroundColor: '#FAF9FE',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2D9FA',
    padding: 12,
    gap: 10,
  },
  trayTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trayTitle: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  uploadDropZone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: '#C4B5FD',
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  uploadDropIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadDropTitle: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  uploadDropSub: {
    fontSize: 11,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  browsePill: {
    height: 28,
    paddingHorizontal: 11,
    borderRadius: 14,
    backgroundColor: LAVENDER_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  browsePillText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  attachQuickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  attachTile: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    paddingVertical: 8,
  },
  attachTileIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachTileLabel: {
    fontSize: 11,
    fontFamily: Fonts.bodySemiBold,
    color: DARK_INK,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 4,
  },
  emojiCell: {
    width: '16.4%',
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiGlyph: {
    fontSize: 20,
  },
  stickerRow: {
    gap: 8,
  },
  stickerPill: {
    backgroundColor: LAVENDER_BG,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  stickerText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  quickReplyRow: {
    gap: 7,
    paddingBottom: 2,
  },
  quickReplyPill: {
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 15,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickReplyText: {
    fontSize: 11.5,
    fontFamily: Fonts.bodySemiBold,
    color: PURPLE_CTA,
  },
  stagedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: LAVENDER_BG,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  stagedName: {
    flex: 1,
    minWidth: 0,
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  stagedSize: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputPill: {
    flex: 1,
    minWidth: 0,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#F5F3FC',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    gap: 2,
  },
  pillIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillIconBtnActive: {
    backgroundColor: LAVENDER_BG,
  },
  composerInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    fontFamily: Fonts.bodyRegular,
    color: DARK_INK,
    paddingHorizontal: 4,
    paddingVertical: 0,
  },
  sendCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PURPLE_CTA,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.pill,
  },
  sendCircleBtnIdle: {
    backgroundColor: LAVENDER_BG,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
});
