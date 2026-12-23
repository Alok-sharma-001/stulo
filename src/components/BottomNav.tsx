import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { APP_IMAGES } from '../data/mockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { ScreenName } from '../types';
import { Icon, IconName } from './Icon';
import { AnimatedPressable } from './Motion';

interface BottomNavProps {
  currentScreen: ScreenName;
  hidden?: boolean;
  onNavigate: (screen: ScreenName) => void;
}

const PURPLE_ACTIVE = '#3B198C';
const INACTIVE_GRAY = '#6B7280';

const NAV_ITEMS: {
  key: ScreenName;
  label: string;
  icon: IconName;
  color: string;
}[] = [
  {
    key: 'home',
    label: 'Home',
    icon: 'home',
    color: PURPLE_ACTIVE,
  },
  {
    key: 'comm',
    label: 'Community',
    icon: 'users',
    color: PURPLE_ACTIVE,
  },
  {
    key: 'msg',
    label: 'Messages',
    icon: 'msg',
    color: PURPLE_ACTIVE,
  },
  {
    key: 'prof',
    label: 'Profile',
    icon: 'user',
    color: PURPLE_ACTIVE,
  },
];

export function BottomNav({
  currentScreen,
  hidden = false,
  onNavigate,
}: BottomNavProps) {
  const insets = useSafeAreaInsets();
  if (
    currentScreen === 'welcome' ||
    currentScreen === 'auth' ||
    currentScreen === 'forgot' ||
    currentScreen === 'detail' ||
    currentScreen === 'referral' ||
    currentScreen === 'organizer' ||
    hidden
  )
    return null;

  const activeTab: ScreenName =
    currentScreen === 'tix' ||
    currentScreen === 'events' ||
    currentScreen === 'notif'
      ? 'home'
      : currentScreen;

  return (
    <View
      style={[
        styles.nav,
        {
          paddingBottom: Math.max(insets.bottom, 8),
          height: 62 + Math.max(insets.bottom, 8),
        },
      ]}
    >
      {NAV_ITEMS.map((item) => {
        const active = activeTab === item.key;
        return (
          <AnimatedPressable
            key={item.key}
            style={styles.nb}
            scaleTo={0.92}
            hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
            onPress={() => onNavigate(item.key)}
            accessibilityRole="button"
            accessibilityLabel={item.label}
          >
            {active ? <View style={styles.topIndicator} /> : null}
            <View style={styles.iconSlot}>
              {item.key === 'prof' ? (
                <View
                  style={[
                    styles.avatarRing,
                    active && styles.avatarRingActive,
                  ]}
                >
                  <Image
                    source={APP_IMAGES.avatarAlok}
                    fadeDuration={0}
                    style={styles.avatarImg}
                  />
                </View>
              ) : (
                <Icon
                  name={item.icon}
                  size={22}
                  color={active ? item.color : INACTIVE_GRAY}
                  fill={active ? item.color : 'none'}
                />
              )}
            </View>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              style={[
                styles.label,
                { color: active ? item.color : INACTIVE_GRAY },
                active && { fontFamily: Fonts.bodyBold },
              ]}
            >
              {item.label}
            </Text>
          </AnimatedPressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
    ...Shadows.nav,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 0,
    paddingHorizontal: 8,
    zIndex: 10,
  },
  nb: {
    flex: 1,
    minWidth: 64,
    height: 60,
    paddingTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    position: 'relative',
  },
  topIndicator: {
    position: 'absolute',
    top: 0,
    width: '66%',
    maxWidth: 64,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: PURPLE_ACTIVE,
  },
  iconSlot: {
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRing: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: 'rgba(142,148,160,0.55)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRingActive: {
    borderWidth: 2,
    borderColor: PURPLE_ACTIVE,
  },
  avatarImg: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  label: {
    fontSize: 11,
    color: Colors.grey,
    fontFamily: Fonts.bodyMedium,
  },
});
