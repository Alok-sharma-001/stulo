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
  | 'detail'
  | 'organizer';

export type AppRole = 'candidate' | 'recruiter';

export type OpportunityKind =
  | 'Job'
  | 'Internship'
  | 'General & Case Competition'
  | 'Quiz'
  | 'Hackathon'
  | 'Workshop & Webinar'
  | 'Cultural Event'
  | 'Scholarship'
  | 'Festival'
  | 'Assessment';

export type QuestionTypeId =
  | 'mcq'
  | 'fill_blanks'
  | 'text_box'
  | 'single_line'
  | 'checkbox'
  | 'code'
  | 'comprehension'
  | 'writing_test'
  | 'typing_test'
  | 'audio'
  | 'audio_video'
  | 'submission';

export interface AssessmentQuestion {
  id: string;
  type: QuestionTypeId;
  section: string;
  title: string;
  marks: number;
  options?: string[];
  correctIdx?: number;
}

export interface OpportunityStage {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  kind: 'registration' | 'assessment' | 'submission' | 'interview';
  duration: string;
  purpose: string;
  skills: string[];
  description: string;
  questions: AssessmentQuestion[];
}

export interface OrganizerRegistrant {
  id: string;
  name: string;
  teamName: string;
  college: string;
  email: string;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  domain: 'Engineering' | 'Management' | 'Design' | 'Others';
  educationLevel: string;
  branch: string;
  year: string;
  registeredOn: string;
  regStatus: 'Complete' | 'Incomplete';
  roundStatus: 'In Progress' | 'Shortlisted' | 'Rejected';
  score: number;
  currentStageId: string;
  highestQualification: string;
  portfolioUrl: string;
  assessmentSubmitted?: boolean;
}

export interface OrganizerListing {
  id: string;
  title: string;
  org: string;
  subtitle: string;
  kind: OpportunityKind;
  eventType: EventType;
  category: string;
  mode: 'Offline' | 'Online';
  venue: string;
  deadline: string;
  visibility: 'public' | 'private';
  branding: 'Only Stulo' | 'Co-Branded';
  moderationStatus: 'Live' | 'Under Moderation' | 'Draft';
  minTeam: number;
  maxTeam: number;
  fee: number;
  rewardText: string;
  prizeAmount: number;
  description: string;
  eligibility: string;
  impressions: number;
  ratings: number;
  stages: OpportunityStage[];
  registrants: OrganizerRegistrant[];
  dailyCounts: number[];
  linkedEventId?: number;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: 'Verified' | 'Pending' | 'Not Added Yet';
  isLeader?: boolean;
}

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
