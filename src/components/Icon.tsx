import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, IconColors } from '../theme/colors';

export type IconName =
  | 'trophy'
  | 'cal'
  | 'brief'
  | 'search'
  | 'sliders'
  | 'bell'
  | 'pin'
  | 'chev'
  | 'arrow'
  | 'back'
  | 'users'
  | 'home'
  | 'user'
  | 'msg'
  | 'uplus'
  | 'link'
  | 'inbox'
  | 'bolt'
  | 'crown'
  | 'shield'
  | 'pencil'
  | 'share'
  | 'cap'
  | 'code'
  | 'star'
  | 'rocket'
  | 'heart'
  | 'ticket'
  | 'clock'
  | 'check'
  | 'x'
  | 'vf'
  | 'send'
  | 'qr'
  | 'flask'
  | 'bookmark'
  | 'flame'
  | 'sparkles'
  | 'info'
  | 'laptop';

export const DEFAULT_ICON_COLORS: Record<IconName, string> = {
  trophy: IconColors.gold,
  cal: IconColors.gold,
  brief: IconColors.blue,
  search: IconColors.blue,
  sliders: IconColors.sky,
  bell: IconColors.sky,
  pin: IconColors.coral,
  chev: IconColors.lavender,
  arrow: IconColors.blue,
  back: IconColors.blue,
  users: IconColors.blue,
  home: IconColors.gold,
  user: IconColors.sky,
  msg: IconColors.lavender,
  uplus: IconColors.green,
  link: IconColors.green,
  inbox: IconColors.coral,
  bolt: IconColors.gold,
  crown: Colors.hl,
  shield: IconColors.green,
  pencil: IconColors.green,
  share: IconColors.sky,
  cap: IconColors.blue,
  code: IconColors.charcoal,
  star: IconColors.lavender,
  rocket: IconColors.coral,
  heart: IconColors.coral,
  ticket: IconColors.green,
  clock: IconColors.lavender,
  check: IconColors.green,
  x: IconColors.coral,
  vf: '#3B82F6',
  send: Colors.white,
  qr: IconColors.blue,
  flask: IconColors.green,
  bookmark: IconColors.coral,
  flame: IconColors.coral,
  sparkles: IconColors.lavender,
  info: IconColors.sky,
  laptop: IconColors.blue,
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  fill?: string;
}

export function Icon({
  name,
  size = 22,
  color,
  fill = 'none',
}: IconProps) {
  const resolvedColor =
    color && color !== 'currentColor' ? color : DEFAULT_ICON_COLORS[name];

  if (name === 'vf') {
    return (
      <Ionicons name="checkmark-circle" size={size} color={resolvedColor} />
    );
  }

  if (name === 'crown') {
    return (
      <MaterialCommunityIcons
        name="crown"
        size={size}
        color={resolvedColor}
      />
    );
  }

  const filled = fill !== 'none';

  switch (name) {
    case 'trophy':
      return <Ionicons name={filled ? 'trophy' : 'trophy-outline'} size={size} color={resolvedColor} />;
    case 'cal':
      return <Ionicons name={filled ? 'calendar' : 'calendar-outline'} size={size} color={resolvedColor} />;
    case 'brief':
      return <Ionicons name={filled ? 'briefcase' : 'briefcase-outline'} size={size} color={resolvedColor} />;
    case 'search':
      return <Ionicons name="search" size={size} color={resolvedColor} />;
    case 'sliders':
      return <Ionicons name="options-outline" size={size} color={resolvedColor} />;
    case 'bell':
      return <Ionicons name="notifications" size={size} color={resolvedColor} />;
    case 'pin':
      return <Ionicons name="location-sharp" size={size} color={resolvedColor} />;
    case 'chev':
      return <Ionicons name="chevron-down" size={size} color={resolvedColor} />;
    case 'arrow':
      return <Ionicons name="arrow-forward" size={size} color={resolvedColor} />;
    case 'back':
      return <Ionicons name="chevron-back" size={size} color={resolvedColor} />;
    case 'users':
      return <Ionicons name={filled ? 'people' : 'people-outline'} size={size} color={resolvedColor} />;
    case 'home':
      return <Ionicons name={filled ? 'home' : 'home-outline'} size={size} color={resolvedColor} />;
    case 'user':
      return <Ionicons name={filled ? 'person' : 'person-outline'} size={size} color={resolvedColor} />;
    case 'msg':
      return <Ionicons name={filled ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline'} size={size} color={resolvedColor} />;
    case 'uplus':
      return <Ionicons name="person-add" size={size} color={resolvedColor} />;
    case 'link':
      return <Ionicons name="link" size={size} color={resolvedColor} />;
    case 'inbox':
      return <Ionicons name="mail-unread" size={size} color={resolvedColor} />;
    case 'bolt':
      return <Ionicons name="flash" size={size} color={resolvedColor} />;
    case 'shield':
      return <Ionicons name="shield-checkmark" size={size} color={resolvedColor} />;
    case 'pencil':
      return <Ionicons name="create" size={size} color={resolvedColor} />;
    case 'share':
      return <Ionicons name="share-social" size={size} color={resolvedColor} />;
    case 'cap':
      return <Ionicons name="school" size={size} color={resolvedColor} />;
    case 'code':
      return <Ionicons name="code-slash" size={size} color={resolvedColor} />;
    case 'star':
      return <Ionicons name={filled ? 'star' : 'star-outline'} size={size} color={resolvedColor} />;
    case 'rocket':
      return <Ionicons name={filled ? 'rocket' : 'rocket-outline'} size={size} color={resolvedColor} />;
    case 'heart':
      return <Ionicons name={filled ? 'heart' : 'heart-outline'} size={size} color={resolvedColor} />;
    case 'ticket':
      return <Ionicons name="ticket" size={size} color={resolvedColor} />;
    case 'clock':
      return <Ionicons name="time" size={size} color={resolvedColor} />;
    case 'check':
      return <Ionicons name="checkmark" size={size} color={resolvedColor} />;
    case 'x':
      return <Ionicons name="close" size={size} color={resolvedColor} />;
    case 'send':
      return <Ionicons name="send" size={size} color={resolvedColor} />;
    case 'qr':
      return <Ionicons name="qr-code" size={size} color={resolvedColor} />;
    case 'flask':
      return <Ionicons name="flask" size={size} color={resolvedColor} />;
    case 'bookmark':
      return <Ionicons name={filled ? 'bookmark' : 'bookmark-outline'} size={size} color={resolvedColor} />;
    case 'flame':
      return <Ionicons name="flame" size={size} color={resolvedColor} />;
    case 'sparkles':
      return <Ionicons name="sparkles" size={size} color={resolvedColor} />;
    case 'info':
      return <Ionicons name="information-circle" size={size} color={resolvedColor} />;
    case 'laptop':
      return <Ionicons name="laptop" size={size} color={resolvedColor} />;
    default:
      return <Ionicons name="ellipse-outline" size={size} color={resolvedColor} />;
  }
}

interface CircleIconProps {
  name: IconName;
  bg?: string;
  size?: number;
  iconSize?: number;
  iconColor?: string;
  style?: ViewStyle;
}

export function CircleIcon({
  name,
  bg,
  size = 36,
  iconSize,
  iconColor = Colors.white,
  style,
}: CircleIconProps) {
  const fillBg = bg ?? DEFAULT_ICON_COLORS[name];
  const resolvedIconSize = iconSize ?? Math.round(size * 0.52);

  return (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: fillBg,
        },
        style,
      ]}
    >
      <Icon name={name} size={resolvedIconSize} color={iconColor} fill={iconColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
