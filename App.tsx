import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import {
  BowlbyOne_400Regular,
} from '@expo-google-fonts/bowlby-one';
import {
  Hind_400Regular,
  Hind_500Medium,
  Hind_600SemiBold,
  Hind_700Bold,
} from '@expo-google-fonts/hind';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
  Outfit_900Black,
} from '@expo-google-fonts/outfit';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomNav } from './src/components/BottomNav';
import {
  CollegeSheet,
  EditAboutSheet,
  EventsFilterKey,
  EventsFilterSheet,
  HomeFilterSheet,
  StudentFilterSheet,
} from './src/components/FilterSheets';
import { FadeInView } from './src/components/Motion';
import { CampusOption } from './src/components/SelectCampusModal';
import { Toast } from './src/components/Toast';
import {
  EVENT_IMAGES,
  EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TICKETS,
  PROFILE_DATA,
} from './src/data/mockData';
import { INITIAL_ORGANIZER_LISTINGS } from './src/data/organizerMockData';
import { OrganizerPortalScreen } from './src/organizer/OrganizerPortalScreen';
import { AuthMode, AuthScreen } from './src/screens/AuthScreen';
import { CommunityScreen } from './src/screens/CommunityScreen';
import { EventDetailScreen } from './src/screens/EventDetailScreen';
import { EventsScreen } from './src/screens/EventsScreen';
import { ForgotPasswordScreen } from './src/screens/ForgotPasswordScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MessagesScreen } from './src/screens/MessagesScreen';
import { NotificationsScreen } from './src/screens/NotificationsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ReferralScreen } from './src/screens/ReferralScreen';
import { TicketsScreen } from './src/screens/TicketsScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { Colors } from './src/theme/colors';
import { useResponsiveLayout, WEB_MAX_SHELL_WIDTH } from './src/utils/responsive';
import {
  EventFilters,
  EventItem,
  EventType,
  HomeFilters,
  NotificationItem,
  OpportunityKind,
  OrganizerListing,
  ScreenName,
  StudentFilters,
  TicketItem,
} from './src/types';

type ActiveSheet = 'home' | 'college' | 'student' | 'events' | 'about' | null;

export default function App() {
  useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    Outfit_900Black,
    BowlbyOne_400Regular,
    Hind_400Regular,
    Hind_500Medium,
    Hind_600SemiBold,
    Hind_700Bold,
  });

  const [screen, setScreen] = useState<ScreenName>('welcome');
  const [prevScreen, setPrevScreen] = useState<ScreenName>('welcome');
  const [authMode, setAuthMode] = useState<AuthMode>('signup');
  const [selectedEventId, setSelectedEventId] = useState(0);

  const [tickets, setTickets] = useState<TicketItem[]>(INITIAL_TICKETS);
  const [eventsList, setEventsList] = useState<EventItem[]>(EVENTS);
  const [organizerListings, setOrganizerListings] = useState<
    OrganizerListing[]
  >(INITIAL_ORGANIZER_LISTINGS);
  const [activeOrganizerId, setActiveOrganizerId] = useState<string>(
    INITIAL_ORGANIZER_LISTINGS[0].id
  );
  const [openHostModalOnEnter, setOpenHostModalOnEnter] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [college, setCollege] = useState('All Colleges');
  const [selectedCampus, setSelectedCampus] = useState<CampusOption>({
    id: 'test-campus',
    name: 'Test Campus',
    city: 'Vikrant University',
  });
  const [savedEvents, setSavedEvents] = useState<Record<number, boolean>>({});
  const [registeredEvents, setRegisteredEvents] = useState<
    Record<number, boolean>
  >({});
  const [about, setAbout] = useState(PROFILE_DATA.about);

  const [homeFilters, setHomeFilters] = useState<HomeFilters>({
    location: 'All Colleges',
    category: 'All',
    status: 'All',
  });
  const [eventFilters, setEventFilters] = useState<EventFilters>({
    type: 'All',
    team: '',
    pay: '',
    cat: '',
    sort: '',
    mode: '',
    status: '',
  });
  const [studentFilters, setStudentFilters] = useState<StudentFilters>({
    college: 'All Colleges',
    branch: 'Any',
    year: 'Any',
  });

  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [eventsFilterKey, setEventsFilterKey] =
    useState<EventsFilterKey>('all');

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [inChatThread, setInChatThread] = useState(false);
  const { isWebDesktop } = useResponsiveLayout();
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToastMsg(null);
    }, 2200);
  }, []);

  const navigate = useCallback(
    (next: ScreenName) => {
      if (next !== screen) {
        setPrevScreen(screen);
        setScreen(next);
        if (next !== 'msg') setInChatThread(false);
      }
      setActiveSheet(null);
    },
    [screen]
  );

  const openEvent = useCallback(
    (eventId: number) => {
      setSelectedEventId(eventId);
      navigate('detail');
    },
    [navigate]
  );

  const goBack = useCallback(() => {
    if (screen === 'detail') {
      navigate(prevScreen === 'detail' ? 'home' : prevScreen);
      return true;
    }
    if (screen === 'tix' || screen === 'events' || screen === 'notif') {
      navigate('home');
      return true;
    }
    if (screen === 'forgot') {
      setAuthMode('login');
      navigate('auth');
      return true;
    }
    if (screen === 'auth') {
      navigate('welcome');
      return true;
    }
    if (screen === 'referral') {
      navigate('comm');
      return true;
    }
    return false;
  }, [screen, prevScreen, navigate]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', goBack);
    return () => sub.remove();
  }, [goBack]);

  const toggleSaveEvent = useCallback((id: number) => {
    setSavedEvents((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleRegister = useCallback(
    (eventId: number) => {
      if (registeredEvents[eventId]) return;
      setRegisteredEvents((prev) => ({ ...prev, [eventId]: true }));

      const ev = eventsList.find((item) => item.id === eventId);
      if (ev && !tickets.some((t) => t.title === ev.title)) {
        const ticketNo = String(62000 + eventId * 137);
        setTickets((prev) => [
          {
            id: ticketNo,
            title: ev.title,
            category: ev.type,
            org: ev.org,
            date: ev.date,
            deadline: ev.date.split('·')[0]?.trim() || ev.date,
            registeredOn: 'Just now',
            registeredBy: 'You (aloks92440@gmail.com)',
            secondStepLabel: ev.max > 1 ? 'Team' : 'Extended Form',
            secondStepDone: ev.max <= 1,
            venue: ev.venue || ev.mode,
            ticketNo,
            college: 'Test Campus',
            upcoming: true,
            thumb: ev.thumb,
            eventId: ev.id,
          },
          ...prev,
        ]);
      }

      showToast('You’re registered! Your ticket is in My Tickets.');
    },
    [registeredEvents, eventsList, tickets, showToast]
  );

  const mapKindToEventType = (kind: OpportunityKind): EventType => {
    switch (kind) {
      case 'Quiz':
      case 'Assessment':
        return 'Quiz';
      case 'Hackathon':
        return 'Hackathon';
      case 'Cultural Event':
      case 'Festival':
        return 'Cultural';
      case 'Internship':
      case 'Workshop & Webinar':
        return 'Workshop';
      default:
        return 'Case Competition';
    }
  };

  const handleCreateOrganizerListing = useCallback(
    (kind: OpportunityKind): OrganizerListing => {
      const nextEventId =
        eventsList.reduce((maxId, item) => Math.max(maxId, item.id), -1) + 1;
      const mappedType = mapKindToEventType(kind);
      const img = EVENT_IMAGES[nextEventId % EVENT_IMAGES.length];
      const defaultTitle =
        kind === 'Job'
          ? 'Graduate Software Engineer'
          : kind === 'Internship'
          ? 'Frontend Engineering Intern'
          : kind === 'Festival'
          ? 'Stulo Campus Fest 2027'
          : kind === 'Assessment'
          ? 'Hiring Coding Assessment'
          : `New ${kind}`;

      const newEvent: EventItem = {
        id: nextEventId,
        title: defaultTitle,
        type: mappedType,
        org: 'Test Campus Org',
        mode: kind === 'Internship' || kind === 'Job' ? 'Online' : 'Offline',
        venue: kind === 'Internship' || kind === 'Job' ? '' : 'Main Auditorium',
        min: 1,
        max: kind === 'Hackathon' || kind === 'General & Case Competition' ? 4 : 1,
        cat: mappedType === 'Cultural' ? 'Cultural' : 'Technology',
        prize: 15000,
        fee: 0,
        days: 14,
        posted: 'Today',
        tag: `Hosted via Stulo Organizer Portal · ${kind}`,
        date: '15 Jan 2027 · 10:00 AM',
        poster: img.poster,
        thumb: img.thumb,
      };
      setEventsList((prev) => [newEvent, ...prev]);

      const created: OrganizerListing = {
        id: `org-${Date.now()}`,
        title: defaultTitle,
        org: newEvent.org,
        subtitle: `${kind} · Hosted on Stulo`,
        kind,
        eventType: mappedType,
        category: newEvent.cat,
        mode: newEvent.mode,
        venue: newEvent.venue || 'Online',
        deadline: '15 Jan 27, 11:59 PM IST',
        visibility: 'public',
        branding: 'Only Stulo',
        moderationStatus: 'Live',
        minTeam: newEvent.min,
        maxTeam: newEvent.max,
        fee: 0,
        rewardText: kind === 'Job' ? '₹8 LPA CTC' : '₹15,000 Prize',
        prizeAmount: 15000,
        description: newEvent.tag,
        eligibility: 'Everyone can apply · College students & graduates',
        impressions: 120,
        ratings: 5.0,
        linkedEventId: nextEventId,
        dailyCounts: [2, 5, 9, 14],
        stages: [
          {
            id: 'reg',
            code: 'REG',
            name: 'All Registrations',
            subtitle: 'Candidate registration form intake',
            kind: 'registration',
            duration: '00:15:00',
            purpose: kind === 'Job' || kind === 'Internship' ? 'Hiring' : 'Screening',
            skills: ['Problem Solving'],
            description: 'Collect participant profile and portfolio links.',
            questions: [],
          },
          {
            id: 'r1',
            code: 'R1',
            name: 'Round 1 Assessment',
            subtitle: 'Assessment for opportunity',
            kind: 'assessment',
            duration: '00:30:00',
            purpose: 'Skilling',
            skills: ['Aptitude', 'Technical'],
            description: 'Automated online screening assessment.',
            questions: [],
          },
        ],
        registrants: [],
      };
      setOrganizerListings((prev) => [created, ...prev]);
      return created;
    },
    [eventsList]
  );

  const handleUpdateOrganizerListing = useCallback(
    (updated: OrganizerListing) => {
      setOrganizerListings((prev) =>
        prev.map((l) => (l.id === updated.id ? updated : l))
      );
      if (updated.linkedEventId !== undefined) {
        setEventsList((prev) =>
          prev.map((ev) =>
            ev.id === updated.linkedEventId
              ? {
                  ...ev,
                  title: updated.title,
                  org: updated.org,
                  mode: updated.mode,
                  venue: updated.venue,
                  min: updated.minTeam,
                  max: updated.maxTeam,
                  prize: updated.prizeAmount,
                  fee: updated.fee,
                }
              : ev
          )
        );
      }
    },
    []
  );

  const openOrganizerPortal = useCallback(
    (openHost = false) => {
      setOpenHostModalOnEnter(openHost);
      navigate('organizer');
    },
    [navigate]
  );

  return (
    <SafeAreaProvider>
      <View style={[styles.root, isWebDesktop && styles.desktopBackdrop]}>
        <View
          style={[
            styles.shell,
            isWebDesktop &&
              (screen === 'organizer'
                ? styles.organizerDesktopShell
                : styles.desktopShell),
          ]}
        >
          <StatusBar style="light" />

        <FadeInView key={screen} distance={10} duration={240} style={{ flex: 1 }}>
          {screen === 'welcome' && (
            <WelcomeScreen
              onGetStarted={() => {
                setAuthMode('signup');
                navigate('auth');
              }}
              onLogin={() => {
                setAuthMode('login');
                navigate('auth');
              }}
            />
          )}

          {screen === 'auth' && (
            <AuthScreen
              initialMode={authMode}
              onBack={() => navigate('welcome')}
              onForgotPassword={() => navigate('forgot')}
              onSuccess={(payload) => {
                if (payload?.role === 'recruiter') {
                  showToast('Welcome to Stulo Organizer Portal!');
                  openOrganizerPortal(true);
                  return;
                }
                showToast('Welcome to Stulo!');
                navigate('home');
              }}
              onToast={showToast}
            />
          )}

          {screen === 'forgot' && (
            <ForgotPasswordScreen
              onBackToLogin={() => {
                setAuthMode('login');
                navigate('auth');
              }}
              onResetSuccess={() => {
                setAuthMode('login');
                showToast('Password updated! You can now log in.');
                navigate('auth');
              }}
              onToast={showToast}
            />
          )}

          {screen === 'home' && (
            <HomeScreen
              tickets={tickets}
              events={eventsList}
              unreadNotifCount={notifications.filter((n) => n.unread).length}
              homeFilters={homeFilters}
              savedEvents={savedEvents}
              selectedCampus={selectedCampus}
              onSelectCampus={(campus) => {
                setSelectedCampus(campus);
                showToast(`Switched to ${campus.name}`);
              }}
              onChangeHomeFilters={setHomeFilters}
              onOpenFilterSheet={() => setActiveSheet('home')}
              onToggleSave={toggleSaveEvent}
              onNavigate={navigate}
              onOpenEvent={openEvent}
              onToast={showToast}
            />
          )}

          {screen === 'notif' && (
            <NotificationsScreen
              notifications={notifications}
              onBack={() => navigate('home')}
              onMarkRead={(id) =>
                setNotifications((prev) =>
                  prev.map((item) =>
                    item.id === id ? { ...item, unread: false } : item
                  )
                )
              }
              onMarkAllRead={() =>
                setNotifications((prev) =>
                  prev.map((item) => ({ ...item, unread: false }))
                )
              }
              onToast={showToast}
            />
          )}

          {screen === 'tix' && (
            <TicketsScreen
              tickets={tickets}
              onNavigate={navigate}
              onOpenEvent={openEvent}
            />
          )}

          {screen === 'comm' && (
            <CommunityScreen
              studentFilters={studentFilters}
              onOpenStudentFilterSheet={() => setActiveSheet('student')}
              onNavigate={navigate}
              onToast={showToast}
            />
          )}

          {screen === 'referral' && (
            <ReferralScreen
              onBack={() => navigate('comm')}
              onToast={showToast}
            />
          )}

          {screen === 'msg' && (
            <MessagesScreen
              onNavigate={navigate}
              onThreadOpenChange={setInChatThread}
            />
          )}

          {screen === 'prof' && (
            <ProfileScreen
              about={about}
              selectedCampus={selectedCampus}
              onSelectCampus={(campus) => {
                setSelectedCampus(campus);
                showToast(`Switched to ${campus.name}`);
              }}
              onBack={() => navigate('home')}
              onEditAbout={() => setActiveSheet('about')}
              onSaveAbout={setAbout}
              onShare={() => showToast('Link copied')}
              onOpenOrganizerPortal={() => openOrganizerPortal(true)}
              onLogout={() => {
                showToast('Signed out');
                navigate('welcome');
              }}
              onToast={showToast}
            />
          )}

          {screen === 'events' && (
            <EventsScreen
              events={eventsList}
              filters={eventFilters}
              savedEvents={savedEvents}
              onChangeFilters={setEventFilters}
              onOpenFilterSheet={(key) => {
                setEventsFilterKey(key);
                setActiveSheet('events');
              }}
              onToggleSave={toggleSaveEvent}
              onShare={() => showToast('Link copied')}
              onNavigate={navigate}
              onOpenEvent={openEvent}
            />
          )}

          {screen === 'organizer' && (
            <OrganizerPortalScreen
              listings={organizerListings}
              activeListingId={activeOrganizerId}
              initialHostModalOpen={openHostModalOnEnter}
              onSelectListing={setActiveOrganizerId}
              onUpdateListing={handleUpdateOrganizerListing}
              onCreateListing={handleCreateOrganizerListing}
              onPreviewStudentEvent={(listing) => {
                if (listing.linkedEventId !== undefined) {
                  openEvent(listing.linkedEventId);
                } else {
                  openEvent(0);
                }
              }}
              onExitToStudentApp={() => navigate('home')}
              onToast={showToast}
            />
          )}

          {screen === 'detail' && (
            <EventDetailScreen
              eventId={selectedEventId}
              events={eventsList}
              assessmentStage={
                organizerListings
                  .find((l) => l.linkedEventId === selectedEventId)
                  ?.stages.find((s) => s.kind === 'assessment')
              }
              isSaved={!!savedEvents[selectedEventId]}
              isRegistered={!!registeredEvents[selectedEventId]}
              onBack={() =>
                navigate(prevScreen === 'detail' ? 'home' : prevScreen)
              }
              onShare={() => showToast('Link copied')}
              onToggleSave={() => toggleSaveEvent(selectedEventId)}
              onRegister={() => handleRegister(selectedEventId)}
              onToast={showToast}
            />
          )}
        </FadeInView>

        <BottomNav
          currentScreen={screen}
          hidden={inChatThread && screen === 'msg'}
          onNavigate={navigate}
        />
        <Toast message={toastMsg} />

        {/* Bottom Sheets */}
        <HomeFilterSheet
          visible={activeSheet === 'home'}
          filters={homeFilters}
          onChange={setHomeFilters}
          onClose={() => setActiveSheet(null)}
        />
        <CollegeSheet
          visible={activeSheet === 'college'}
          selected={college}
          onSelect={setCollege}
          onClose={() => setActiveSheet(null)}
        />
        <StudentFilterSheet
          visible={activeSheet === 'student'}
          filters={studentFilters}
          onChange={setStudentFilters}
          onClose={() => setActiveSheet(null)}
        />
        <EventsFilterSheet
          visible={activeSheet === 'events'}
          filterKey={eventsFilterKey}
          filters={eventFilters}
          onChange={setEventFilters}
          onClose={() => setActiveSheet(null)}
        />
        <EditAboutSheet
          visible={activeSheet === 'about'}
          about={about}
          onSave={(next) => {
            setAbout(next);
            showToast('Bio updated');
          }}
          onClose={() => setActiveSheet(null)}
        />
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  desktopBackdrop: {
    backgroundColor: '#E9E4F5',
    alignItems: 'center',
  },
  shell: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.bg,
  },
  desktopShell: {
    maxWidth: WEB_MAX_SHELL_WIDTH,
    overflow: 'hidden',
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 8,
  },
  organizerDesktopShell: {
    maxWidth: 1280,
    overflow: 'hidden',
    shadowColor: Colors.ind,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 8,
  },
});
