import { ImageSourcePropType } from 'react-native';

export type ScreenName =
  | 'welcome'
  | 'auth'
  | 'forgot'
  | 'home'
  | 'tix'
  | 'notif'
  | 'comm'
  | 'referral'
  | 'msg'
  | 'prof'
  | 'events'
  | 'detail';

export type EventType =
  | 'Hackathon'
  | 'Case Competition'
  | 'Quiz'
  | 'Workshop'
  | 'Cultural'
  | 'Sports';

export interface EventItem {
  id: number;
  title: string;
  type: EventType;
  org: string;
  mode: 'Offline' | 'Online';
  venue: string;
  min: number;
  max: number;
  cat: string;
  prize: number;
  fee: number;
  days: number;
  posted: string;
  tag: string;
  date: string;
  poster: ImageSourcePropType;
  thumb: ImageSourcePropType;
}

export interface StageItem {
  month: string;
  day: string;
  title: string;
  desc: string;
}

export interface TicketItem {
  id: string;
  title: string;
  category: string;
  org?: string;
  date: string;
  deadline?: string;
  registeredOn?: string;
  registeredBy?: string;
  teamName?: string;
  secondStepLabel?: string;
  secondStepDone?: boolean;
  venue: string;
  ticketNo: string;
  college: string;
  upcoming: boolean;
  thumb: ImageSourcePropType;
  eventId?: number;
}

export interface PersonItem {
  id: string;
  name: string;
  degree: string;
  year: string;
  aura: string;
  college: string;
  branch: string;
  isTop?: boolean;
  auraBadge?: 'crown' | 'flame' | 'rising';
  tierLabel: string;
  tierPercent: number;
  mutualText: string;
}

export interface ConnectionItem {
  id: string;
  name: string;
  info: string;
  mutual: number;
  college: string;
  isRecent?: boolean;
}

export interface MutualItem {
  id: string;
  name: string;
  mutual: number;
}

export interface IncomingRequest {
  id: string;
  name: string;
  info: string;
  mutual: number;
  time: string;
}

export interface SentRequest {
  id: string;
  name: string;
  info: string;
  time: string;
}

export interface ChatAttachment {
  kind: 'doc' | 'image' | 'audio';
  name: string;
  size?: string;
  uri?: string;
  ext?: string;
}

export interface ChatMessage {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
  attachment?: ChatAttachment;
}

export interface ChatThread {
  id: string;
  name: string;
  subtitle: string;
  lastMessage: string;
  time: string;
  unread: number;
  online?: boolean;
  colorIndex: number;
  messages: ChatMessage[];
}

export interface EventFilters {
  type: 'All' | EventType;
  team: string;
  pay: string;
  cat: string;
  sort: string;
  mode?: '' | 'Offline' | 'Online';
  status?: '' | 'Open to all' | 'Closing soon';
}

export interface HomeFilters {
  location: string;
  category: string;
  status: string;
}

export interface StudentFilters {
  college: string;
  branch: string;
  year: string;
}

export interface NotificationItem {
  id: string;
  kind: 'accepted' | 'request' | 'event' | 'aura';
  title: string;
  body: string;
  date: string;
  actorName: string;
  initial?: string;
  avatarBg?: string;
  avatarImage?: ImageSourcePropType;
  unread?: boolean;
}

export interface ReferralEntry {
  id: string;
  name: string;
  info: string;
  joinedDate: string;
  status: 'approved' | 'pending';
  auraEarned: number;
}
