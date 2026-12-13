import React from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { Colors } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { NotificationItem } from '../types';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  onBack: () => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onToast: (msg: string) => void;
}

export function NotificationsScreen({
  notifications,
  onBack,
  onMarkRead,
  onMarkAllRead,
  onToast,
}: NotificationsScreenProps) {
  const insets = useSafeAreaInsets();
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <View style={styles.container}>
      {/* Deep Indigo Top Navbar matching Stulo brand & Notifications layout */}
      <LinearGradient
        colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
        locations={[0, 0.5, 1]}
        style={[styles.header, { paddingTop: Math.max(insets.top, 14) }]}
      >
        <View style={styles.headerRow}>
          <AnimatedPressable
            style={styles.headerBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            onPress={onBack}
            accessibilityLabel="Back to Home"
          >
            <Ionicons name="arrow-back" size={21} color={Colors.white} />
          </AnimatedPressable>

          <Text style={styles.headerTitle} numberOfLines={1}>
            Notifications
          </Text>

          {unreadCount > 0 ? (
            <AnimatedPressable
              style={styles.headerBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onPress={() => {
                onMarkAllRead();
                onToast('All notifications marked as read');
              }}
              accessibilityLabel="Mark all notifications as read"
            >
              <Ionicons
                name="checkmark-done-outline"
                size={20}
                color="rgba(255,255,255,0.9)"
              />
            </AnimatedPressable>
          ) : (
            <View style={styles.headerSpacer} />
          )}
        </View>
      </LinearGradient>

      {/* Clean White Divider-Separated Notification Feed */}
      <ScrollView
        style={styles.listScroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 96 + insets.bottom,
        }}
      >
        {notifications.length > 0 ? (
          notifications.map((item, idx) => {
            const letter =
              item.initial ??
              item.actorName.trim().charAt(0).toUpperCase() ??
              'N';

            return (
              <FadeInView key={item.id} delay={idx * 40}>
                <Pressable
                  onPress={() => {
                    if (item.unread) {
                      onMarkRead(item.id);
                    }
                    onToast(`${item.actorName} · ${item.title}`);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.title}: ${item.body}`}
                  style={({ pressed }) => [
                    styles.row,
                    item.unread && styles.rowUnread,
                    pressed && styles.rowPressed,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  {/* Circular Photo or Initial Avatar */}
                  <View
                    style={[
                      styles.avatarWrap,
                      !item.avatarImage && {
                        backgroundColor: item.avatarBg ?? '#7E57C2',
                      },
                    ]}
                  >
                    {item.avatarImage ? (
                      <Image
                        source={item.avatarImage}
                        fadeDuration={0}
                        resizeMode="cover"
                        style={styles.avatarImg}
                      />
                    ) : (
                      <Text style={styles.avatarInitial}>{letter}</Text>
                    )}
                  </View>

                  {/* Notification Title, Body & Date */}
                  <View style={styles.contentCol}>
                    <View style={styles.titleRow}>
                      <Text style={styles.rowTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      {item.unread && <View style={styles.unreadDot} />}
                    </View>
                    <Text style={styles.rowBody}>{item.body}</Text>
                    <Text style={styles.rowDate}>{item.date}</Text>
                  </View>
                </Pressable>
                <View style={styles.divider} />
              </FadeInView>
            );
          })
        ) : (
          <View style={styles.emptyWrap}>
            <EmptyState
              icon="bell"
              title="No notifications yet"
              subtitle="Connection updates and campus invites will appear here."
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 36,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSpacer: {
    width: 36,
    height: 36,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 22,
    color: Colors.white,
    fontFamily: Fonts.displayBold,
    letterSpacing: -0.2,
  },
  listScroll: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 15,
    gap: 14,
    backgroundColor: Colors.white,
  },
  rowUnread: {
    backgroundColor: '#F8F6FF',
  },
  rowPressed: {
    backgroundColor: '#F3F0FC',
  },
  avatarWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: 2,
  },
  avatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarInitial: {
    fontSize: 20,
    lineHeight: 24,
    color: Colors.white,
    fontFamily: Fonts.displaySemiBold,
  },
  contentCol: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  rowTitle: {
    flex: 1,
    fontSize: 15.5,
    lineHeight: 20,
    color: Colors.ink,
    fontFamily: Fonts.displayBold,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.ind,
  },
  rowBody: {
    marginTop: 3,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#4B5563',
    fontFamily: Fonts.bodyRegular,
  },
  rowDate: {
    marginTop: 5,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.greyLight,
    fontFamily: Fonts.bodyMedium,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.lineSoft,
  },
  emptyWrap: {
    paddingTop: 48,
    paddingHorizontal: 24,
  },
});
