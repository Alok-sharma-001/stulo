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
  EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TICKETS,
  PROFILE_DATA,
} from './src/data/mockData';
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
  HomeFilters,
  NotificationItem,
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

      const ev = EVENTS[eventId];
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
    [registeredEvents, tickets, showToast]
  );

  return (
    <SafeAreaProvider>
      <View style={[styles.root, isWebDesktop && styles.desktopBackdrop]}>
        <View style={[styles.shell, isWebDesktop && styles.desktopShell]}>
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
              onSuccess={() => {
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
              onLogout={() => {
                showToast('Signed out');
                navigate('welcome');
              }}
              onToast={showToast}
            />
          )}

          {screen === 'events' && (
            <EventsScreen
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

          {screen === 'detail' && (
            <EventDetailScreen
              eventId={selectedEventId}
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
});
