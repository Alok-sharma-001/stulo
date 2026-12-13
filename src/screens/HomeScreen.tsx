import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryStickerRow } from '../components/CategoryStickerRow';
import { EventShowcaseCard } from '../components/EventShowcaseCard';
import { HeroStoriesRow } from '../components/HeroStoriesRow';
import { Icon } from '../components/Icon';
import { AnimatedPressable, FadeInView } from '../components/Motion';
import { PromoBannerSlider } from '../components/PromoBannerSlider';
import {
  CAMPUSES,
  CampusOption,
  SelectCampusModal,
} from '../components/SelectCampusModal';
import { TechFestBanner } from '../components/TechFestBanner';
import { EVENTS, formatInr } from '../data/mockData';
import { CATEGORY_THEMES, Colors, IconColors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { HomeFilters, ScreenName, TicketItem } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

interface HomeScreenProps {
  tickets: TicketItem[];
  unreadNotifCount?: number;
  homeFilters: HomeFilters;
  savedEvents?: Record<number, boolean>;
  selectedCampus?: CampusOption;
  onSelectCampus?: (campus: CampusOption) => void;
  onChangeHomeFilters: (next: HomeFilters) => void;
  onOpenFilterSheet: () => void;
  onToggleSave?: (eventId: number) => void;
  onNavigate: (screen: ScreenName) => void;
  onOpenEvent: (eventId: number) => void;
  onToast: (msg: string) => void;
}

export function HomeScreen({
  tickets,
  unreadNotifCount = 0,
  homeFilters,
  savedEvents = {},
  selectedCampus,
  onSelectCampus,
  onChangeHomeFilters,
  onOpenFilterSheet,
  onToggleSave,
  onNavigate,
  onOpenEvent,
  onToast,
}: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const { hPad, contentWidth, isCompact, ticketSnapWidth } =
    useResponsiveLayout();
  const showcaseCardWidth = isCompact ? 124 : 134;
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState<'all' | 'near'>('all');
  const [heroBannerHeight, setHeroBannerHeight] = useState(340);
  const [campusPickerOpen, setCampusPickerOpen] = useState(false);
  const activeCampus = selectedCampus ?? CAMPUSES[1];
  const hasActiveHomeFilters =
    homeFilters.location !== 'All Colleges' ||
    homeFilters.category !== 'All' ||
    homeFilters.status !== 'All';

  // Scroll-driven collapsible header & white drop transition
  const scrollY = useRef(new Animated.Value(0)).current;
  const collapseDist = 52;
  const stickyHeaderHeight = insets.top + 10 + collapseDist + 56;

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, collapseDist],
    outputRange: [0, -collapseDist],
    extrapolate: 'clamp',
  });

  const topCollapsibleOpacity = scrollY.interpolate({
    inputRange: [0, collapseDist * 0.65],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  // Cross-fade sticky header from deep indigo to crisp white + drop shadow
  const heroScrollEnd = Math.max(collapseDist + 60, heroBannerHeight - 68);
  const whiteStickyOpacity = scrollY.interpolate({
    inputRange: [heroScrollEnd - 44, heroScrollEnd],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const stickyDropShadowOpacity = scrollY.interpolate({
    inputRange: [collapseDist * 0.5, heroScrollEnd],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = EVENTS.filter((e) => {
      const matchCat =
        homeFilters.category === 'All' ||
        e.type === homeFilters.category ||
        (homeFilters.category === 'Technical' && e.cat === 'Technology');
      const matchSearch =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.mode.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
    const sorted =
      sortMode === 'near'
        ? list.filter((e) => e.mode === 'Offline')
        : list;
    return q || homeFilters.category !== 'All' || sortMode === 'near'
      ? sorted
      : sorted.slice(0, 6);
  }, [search, homeFilters.category, sortMode]);

  const upcomingTickets = tickets.filter((t) => t.upcoming).slice(0, 4);

  const handleStickerCategory = (key: string) => {
    switch (key) {
      case 'internships':
        onToast('Campus internships opening soon');
        break;
      case 'jobs':
        onToast('Fresher & campus hiring portal');
        break;
      case 'competitions':
        onNavigate('events');
        break;
      case 'mocktests':
        onChangeHomeFilters({ ...homeFilters, category: 'Quiz' });
        onToast('Showing quizzes & test prep');
        break;
      case 'mockinterviews':
      case 'mentorships':
        onNavigate('comm');
        break;
      case 'hackathons':
        onChangeHomeFilters({ ...homeFilters, category: 'Hackathon' });
        onToast('Showing campus hackathons');
        break;
      case 'courses':
        onChangeHomeFilters({ ...homeFilters, category: 'Workshop' });
        onToast('Showing workshops & skill sessions');
        break;
      case '100days':
        onOpenEvent(0);
        break;
    }
  };

  const featuredItems = [
    {
      event: EVENTS[0],
      orgTag: 'STULO HACKS',
      bannerTitle: '24H CODE\nSPRINT',
      bannerSub: 'Build & pitch live',
      ctaLabel: 'Register now',
      accentGrad: ['rgba(23,9,54,0.35)', 'rgba(23,9,54,0.92)'] as [string, string],
      showRegisterPill: true,
    },
    {
      event: EVENTS[3],
      orgTag: 'QUIZ LEAGUE',
      bannerTitle: 'CURIOSITY\nCHAMPIONS',
      bannerSub: 'One quiz, big glory',
      ctaLabel: 'Participate',
      accentGrad: ['rgba(69,50,169,0.28)', 'rgba(88,28,135,0.92)'] as [string, string],
      showRegisterPill: false,
    },
    {
      event: EVENTS[4],
      orgTag: 'CASE CLUB',
      bannerTitle: 'STRATEGY\nCHALLENGE',
      bannerSub: 'Solve real startups',
      ctaLabel: 'Join team',
      accentGrad: ['rgba(15,118,110,0.25)', 'rgba(15,23,42,0.92)'] as [string, string],
      showRegisterPill: false,
    },
    {
      event: EVENTS[1],
      orgTag: 'AI SOCIETY',
      bannerTitle: 'FUTURE OF\nAI CAMPUS',
      bannerSub: 'Live speaker session',
      ctaLabel: 'Book seat',
      accentGrad: ['rgba(30,58,138,0.3)', 'rgba(15,23,42,0.92)'] as [string, string],
      showRegisterPill: true,
    },
  ].filter((item) => !!item.event);

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        contentContainerStyle={{
          paddingBottom: 112 + insets.bottom,
        }}
      >
        {/* Deep Royal Indigo Hero Container with Signature Bottom Drop Shadow */}
        <View
          style={styles.heroDropOuter}
          onLayout={(e) => {
            const h = Math.ceil(e.nativeEvent.layout.height);
            if (h > 0 && Math.abs(h - heroBannerHeight) > 2) {
              setHeroBannerHeight(h);
            }
          }}
        >
          <LinearGradient
            colors={[Colors.heroTop, Colors.heroMid, Colors.heroBottom]}
            locations={[0, 0.45, 1]}
            style={[
              styles.heroZone,
              {
                paddingTop: stickyHeaderHeight - 2,
                paddingHorizontal: hPad,
              },
            ]}
          >
            {/* Subtle decorative diagonal wave streaks matching festive reference */}
            <View pointerEvents="none" style={styles.heroWaveDecor} />

            {/* Instagram-Style Campus Stories Circles Row Below Search Bar */}
            <HeroStoriesRow
              hPad={hPad}
              compact={isCompact}
              onOpenEvent={onOpenEvent}
              onToast={onToast}
            />

            {/* Animated TECHFEST / TECHBASH wordmark + cool tech mascots */}
            <TechFestBanner
              compact={isCompact}
              showReset={homeFilters.category !== 'All'}
              onReset={() =>
                onChangeHomeFilters({ ...homeFilters, category: 'All' })
              }
            />

            {/* Single Horizontal Scrollable Row of Neobrutalist Sticker Cards */}
            <CategoryStickerRow
              hPad={hPad}
              compact={isCompact}
              onCategoryPress={handleStickerCategory}
            />
          </LinearGradient>
        </View>

        {/* Clean White Lower Section */}
        <View style={styles.lowerBody}>
          {/* Unstop-Style Featured Portrait Posters Section (First in Lower Body) */}
          <FadeInView delay={50} style={styles.featuredSec}>
            <View style={[styles.secHeadRow, { paddingHorizontal: hPad }]}>
              <View style={styles.blueAccentBar} />
              <Text style={styles.shTitle}>Featured</Text>
              <AnimatedPressable
                style={styles.seeAll}
                onPress={() => onNavigate('events')}
              >
                <Text style={styles.seeAllText}>Explore</Text>
                <Icon name="arrow" size={14} color={Colors.ind} />
              </AnimatedPressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              decelerationRate="fast"
              snapToInterval={158}
              contentContainerStyle={[
                styles.featuredRowContent,
                { paddingHorizontal: hPad },
              ]}
            >
              {featuredItems.map((item, idx) => {
                const ev = item.event;
                const saved = !!savedEvents[ev.id];
                return (
                  <FadeInView key={ev.id} delay={60 + idx * 45} distance={10}>
                    <AnimatedPressable
                      style={styles.featuredCardWrap}
                      onPress={() => onOpenEvent(ev.id)}
                    >
                      <ImageBackground
                        source={ev.poster}
                        style={styles.featuredPoster}
                        imageStyle={styles.featuredPosterImg}
                      >
                        <LinearGradient
                          colors={item.accentGrad}
                          locations={[0, 1]}
                          style={StyleSheet.absoluteFill}
                        />

                        <View style={styles.featuredTopTag}>
                          <Text style={styles.featuredTopTagText} numberOfLines={1}>
                            {item.orgTag}
                          </Text>
                        </View>

                        <View style={styles.featuredPosterBottom}>
                          <Text style={styles.featuredHeadline}>
                            {item.bannerTitle}
                          </Text>
                          <Text style={styles.featuredSub} numberOfLines={1}>
                            {item.bannerSub}
                          </Text>
                          {ev.prize > 0 && (
                            <View style={styles.featuredPrizePill}>
                              <Icon name="trophy" size={10} color={Colors.hl} />
                              <Text style={styles.featuredPrizeText}>
                                {formatInr(ev.prize)} PRIZE
                              </Text>
                            </View>
                          )}
                          <View style={styles.featuredCtaPill}>
                            <Text style={styles.featuredCtaText}>
                              {item.ctaLabel}
                            </Text>
                          </View>
                        </View>
                      </ImageBackground>

                      {/* Bottom Chips + Heart Row (matching reference layout) */}
                      <View style={styles.featuredMetaRow}>
                        <View style={styles.featuredPills}>
                          {item.showRegisterPill ? (
                            <View style={styles.featuredChip}>
                              <Text style={styles.featuredChipText}>
                                Register Now
                              </Text>
                            </View>
                          ) : (
                            <>
                              <View style={styles.featuredChip}>
                                <Text style={styles.featuredChipText}>
                                  {ev.mode}
                                </Text>
                              </View>
                              <View style={styles.featuredChip}>
                                <Text style={styles.featuredChipText}>
                                  {ev.fee > 0 ? formatInr(ev.fee) : 'Free'}
                                </Text>
                              </View>
                            </>
                          )}
                        </View>
                        <Pressable
                          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                          onPress={(e) => {
                            e.stopPropagation();
                            onToggleSave?.(ev.id);
                          }}
                          accessibilityLabel="Save featured event"
                        >
                          <Icon
                            name="heart"
                            size={16}
                            color={saved ? '#FB7185' : Colors.grey}
                            fill={saved ? '#FB7185' : 'none'}
                          />
                        </Pressable>
                      </View>

                      <Text style={styles.featuredCardTitle} numberOfLines={2}>
                        {ev.title}
                      </Text>
                    </AnimatedPressable>
                  </FadeInView>
                );
              })}
            </ScrollView>
          </FadeInView>

          {/* Floating White Segmented Toggle Pill with soft drop shadow */}
          <View style={[styles.segWrap, { paddingHorizontal: hPad }]}>
            <View style={styles.segPill}>
              <Pressable
                style={[styles.segOption, sortMode === 'all' && styles.segOptionOn]}
                onPress={() => setSortMode('all')}
              >
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                  style={[
                    styles.segOptionText,
                    sortMode === 'all' && styles.segOptionTextOn,
                  ]}
                >
                  ALL OPPORTUNITIES
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.segOption,
                  sortMode === 'near' && styles.segOptionOn,
                ]}
                onPress={() => setSortMode('near')}
              >
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                  style={[
                    styles.segOptionText,
                    sortMode === 'near' && styles.segOptionTextOn,
                  ]}
                >
                  NEAR YOU
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Events for you — Clean Swiggy-Style Photo + Details Below */}
          <FadeInView
            delay={80}
            style={[styles.sec, { marginTop: 18 }]}
          >
            <View style={[styles.sh, { paddingHorizontal: hPad }]}>
              <View style={styles.blueAccentBar} />
              <Text style={styles.shTitle}>Events for you</Text>
              <AnimatedPressable
                style={styles.seeAll}
                onPress={() => onNavigate('events')}
              >
                <Text style={styles.seeAllText}>See all</Text>
                <Icon name="arrow" size={14} color={Colors.ind} />
              </AnimatedPressable>
            </View>

            {filteredEvents.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                decelerationRate="fast"
                contentContainerStyle={[
                  styles.evRowContent,
                  { paddingHorizontal: hPad },
                ]}
              >
                {filteredEvents.map((e, idx) => (
                  <FadeInView key={e.id} delay={80 + idx * 45}>
                    <EventShowcaseCard
                      event={e}
                      width={showcaseCardWidth}
                      saved={!!savedEvents[e.id]}
                      onPress={onOpenEvent}
                      onToggleSave={onToggleSave}
                    />
                  </FadeInView>
                ))}
              </ScrollView>
            ) : (
              <Text style={[styles.emptyEventsText, { paddingHorizontal: hPad }]}>
                No matching events found. Try clearing filters.
              </Text>
            )}
          </FadeInView>

          {/* My Registrations Stub Carousel */}
          <FadeInView
            delay={110}
            style={[styles.sec, { marginTop: 22, paddingHorizontal: hPad }]}
          >
            <View style={styles.sh}>
              <View style={styles.blueAccentBar} />
              <Text style={styles.shTitle}>My Registrations</Text>
              <View style={styles.cntBadge}>
                <Text style={styles.cntText}>{tickets.length}</Text>
              </View>
              <AnimatedPressable
                style={styles.seeAll}
                onPress={() => onNavigate('tix')}
              >
                <Text style={styles.seeAllText}>See all</Text>
                <Icon name="arrow" size={14} color={Colors.ind} />
              </AnimatedPressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={ticketSnapWidth + 12}
              decelerationRate="fast"
              contentContainerStyle={[
                styles.trowContent,
                { paddingHorizontal: hPad },
              ]}
              style={[styles.trow, { marginHorizontal: -hPad }]}
            >
              {upcomingTickets.map((t) => {
                const catTheme = CATEGORY_THEMES[t.category] ?? {
                  bg: Colors.indLight,
                  fg: Colors.ind,
                };
                return (
                  <AnimatedPressable
                    key={t.id}
                    style={[styles.tk, { width: ticketSnapWidth }]}
                    onPress={() => onNavigate('tix')}
                  >
                    <View style={styles.tkLeft}>
                      <View style={[styles.tg, { backgroundColor: catTheme.bg }]}>
                        <Text style={[styles.tgText, { color: catTheme.fg }]}>
                          {t.category}
                        </Text>
                      </View>
                      <Text style={styles.tkTitle} numberOfLines={1}>
                        {t.title}
                      </Text>
                      <Text style={styles.tkMeta} numberOfLines={1}>
                        {t.date}
                      </Text>
                      <Text style={styles.tkMeta} numberOfLines={1}>
                        {t.venue}
                      </Text>
                    </View>

                    <View style={styles.tkRight}>
                      <Icon name="qr" size={18} color={IconColors.blue} />
                      <Text style={styles.tkNo}>#{t.ticketNo}</Text>
                      <View style={styles.okPill}>
                        <Icon name="check" size={11} color={IconColors.green} />
                        <Text style={styles.okText}>Confirmed</Text>
                      </View>
                    </View>

                    <View style={[styles.notch, styles.notchTop]} />
                    <View style={[styles.notch, styles.notchBottom]} />
                  </AnimatedPressable>
                );
              })}
            </ScrollView>
          </FadeInView>

          {/* Horizontal Deals & Campus Perks Slider (placed below My Registrations) */}
          <FadeInView delay={140} style={{ marginTop: 14 }}>
            <PromoBannerSlider
              hPad={hPad}
              contentWidth={contentWidth}
              onNavigate={onNavigate}
              onOpenEvent={onOpenEvent}
            />
          </FadeInView>
        </View>
      </Animated.ScrollView>

      {/* Collapsible Floating Sticky Header with White + Drop-Shadow Scroll Transition */}
      <Animated.View
        style={[
          styles.stickyHeader,
          {
            paddingTop: insets.top + 10,
            paddingHorizontal: hPad,
            transform: [{ translateY: headerTranslateY }],
          },
        ]}
      >
        {/* Base dark indigo gradient behind sticky header */}
        <LinearGradient
          colors={[Colors.heroTop, Colors.heroMid]}
          style={StyleSheet.absoluteFill}
        />

        {/* Crisp white cross-fade backdrop + drop shadow when scrolled past hero */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.stickyWhiteBg,
            { opacity: whiteStickyOpacity },
          ]}
        />

        {/* Soft bottom drop-shadow line as user scrolls */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.stickyDropBar,
            { opacity: stickyDropShadowOpacity },
          ]}
        />

        {/* Collapsible Greeting/Location Row */}
        <Animated.View style={{ opacity: topCollapsibleOpacity }}>
          <View style={styles.row1}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Pressable
                style={styles.locBtn}
                hitSlop={{ top: 6, bottom: 8, left: 4, right: 8 }}
                onPress={() => setCampusPickerOpen(true)}
                accessibilityLabel="Select campus"
              >
                <Text
                  style={styles.heyText}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.82}
                >
                  <Text style={styles.heyGreeting}>Good morning, </Text>
                  <Text style={styles.heyName}>Alok</Text>
                </Text>
                <Icon name="chev" size={14} color={Colors.white} />
              </Pressable>
              <Pressable
                hitSlop={{ top: 4, bottom: 8, left: 4, right: 8 }}
                onPress={() => setCampusPickerOpen(true)}
              >
                <Text style={styles.locSub} numberOfLines={1}>
                  {activeCampus.name} · {activeCampus.city}
                </Text>
              </Pressable>
            </View>

            <View style={styles.headerActions}>
              <AnimatedPressable
                style={styles.headerActionBtn}
                hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                onPress={() => onNavigate('tix')}
                accessibilityLabel={`Registered (${tickets.length})`}
              >
                <MaterialCommunityIcons
                  name="calendar-check-outline"
                  size={22}
                  color={Colors.white}
                />
                {tickets.length > 0 && (
                  <View style={styles.regBadge}>
                    <Text style={styles.regBadgeText}>{tickets.length}</Text>
                  </View>
                )}
              </AnimatedPressable>

              <AnimatedPressable
                style={styles.headerActionBtn}
                hitSlop={{ top: 8, bottom: 8, left: 6, right: 8 }}
                onPress={() => onNavigate('notif')}
                accessibilityLabel="Notifications"
              >
                <Icon name="bell" size={22} color={Colors.white} />
                {unreadNotifCount > 0 && <View style={styles.notifDot} />}
              </AnimatedPressable>
            </View>
          </View>
        </Animated.View>

        {/* Pinned Search Row + Side Filter Button */}
        <View style={styles.srow}>
          <View style={styles.searchBox}>
            <Icon name="search" size={18} color={Colors.grey} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search 'Hackathons' or events"
              placeholderTextColor={Colors.grey}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <AnimatedPressable
            style={[
              styles.filterSideBtn,
              hasActiveHomeFilters && styles.filterSideBtnActive,
            ]}
            onPress={onOpenFilterSheet}
            accessibilityLabel="Filters"
          >
            <Icon name="sliders" size={19} color="#3B198C" />
            {hasActiveHomeFilters && <View style={styles.filterActiveDot} />}
          </AnimatedPressable>
        </View>
      </Animated.View>

      <SelectCampusModal
        visible={campusPickerOpen}
        selectedId={activeCampus.id}
        onSelect={(campus) => {
          onSelectCampus?.(campus);
          setCampusPickerOpen(false);
        }}
        onClose={() => setCampusPickerOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    paddingBottom: 10,
  },
  stickyWhiteBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  stickyDropBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -10,
    height: 10,
    shadowColor: '#170936',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(23,9,54,0.06)',
  },
  heroDropOuter: {
    shadowColor: '#170936',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 8,
  },
  heroZone: {
    paddingBottom: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
    position: 'relative',
  },
  heroWaveDecor: {
    position: 'absolute',
    left: -40,
    right: -40,
    bottom: 24,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(139,92,246,0.12)',
    transform: [{ rotate: '-3deg' }],
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 12,
  },
  locBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heyText: {
    fontSize: 17.5,
    fontFamily: Fonts.displayBlack,
    color: Colors.white,
    letterSpacing: 0.1,
  },
  heyGreeting: {
    fontSize: 16.5,
    fontFamily: Fonts.displayMedium,
    color: '#E2D9FF',
    letterSpacing: 0,
  },
  heyName: {
    fontSize: 18,
    fontFamily: Fonts.displayBlack,
    color: Colors.white,
    letterSpacing: 0.2,
  },
  locSub: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: '#D8CCFF',
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerActionBtn: {
    width: 34,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  regBadge: {
    position: 'absolute',
    top: 3,
    right: -2,
    minWidth: 16,
    height: 15,
    borderRadius: 7.5,
    paddingHorizontal: 3.5,
    backgroundColor: Colors.magentaStart,
    borderWidth: 1.5,
    borderColor: Colors.heroTop,
    alignItems: 'center',
    justifyContent: 'center',
  },
  regBadgeText: {
    fontSize: 9,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
    lineHeight: 10,
  },
  notifDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.magentaStart,
    borderWidth: 1.5,
    borderColor: Colors.heroTop,
  },
  srow: {
    flexDirection: 'row',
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
    color: Colors.ink,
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
    backgroundColor: '#EDE9FE',
    borderColor: '#3B198C',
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
  lowerBody: {
    backgroundColor: Colors.bg,
    paddingTop: 18,
  },
  featuredSec: {
    marginBottom: 18,
  },
  secHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  blueAccentBar: {
    width: 3.5,
    height: 18,
    borderRadius: 2,
    backgroundColor: '#1D74F5',
  },
  featuredRowContent: {
    gap: 12,
    paddingBottom: 4,
  },
  featuredCardWrap: {
    width: 146,
  },
  featuredPoster: {
    width: 146,
    height: 196,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: 10,
    justifyContent: 'space-between',
    overflow: 'hidden',
    ...Shadows.card,
  },
  featuredPosterImg: {
    resizeMode: 'cover',
  },
  featuredTopTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  featuredTopTagText: {
    fontSize: 9,
    fontFamily: Fonts.bodyBold,
    color: Colors.heroTop,
    letterSpacing: 0.4,
  },
  featuredPosterBottom: {
    gap: 4,
  },
  featuredHeadline: {
    fontSize: 15,
    fontFamily: Fonts.displayExtraBold,
    lineHeight: 18,
    color: Colors.white,
    letterSpacing: -0.3,
  },
  featuredSub: {
    fontSize: 10.5,
    fontFamily: Fonts.bodyMedium,
    color: '#E9D5FF',
  },
  featuredPrizePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 2,
  },
  featuredPrizeText: {
    fontSize: 9,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  featuredCtaPill: {
    alignSelf: 'center',
    marginTop: 4,
    paddingHorizontal: 12,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredCtaText: {
    fontSize: 9.5,
    fontFamily: Fonts.bodyBold,
    color: Colors.white,
  },
  featuredMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 6,
  },
  featuredPills: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
  },
  featuredChip: {
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredChipText: {
    fontSize: 10.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  featuredCardTitle: {
    marginTop: 6,
    fontSize: 13.5,
    fontFamily: Fonts.displayBold,
    lineHeight: 18,
    color: Colors.ink,
  },
  segWrap: {
    alignItems: 'center',
  },
  segPill: {
    width: '100%',
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.line,
    flexDirection: 'row',
    padding: 3,
    ...Shadows.pill,
  },
  segOption: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segOptionOn: {
    backgroundColor: '#EDE9FE',
  },
  segOptionText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.grey,
    letterSpacing: 0.4,
  },
  segOptionTextOn: {
    color: '#3B198C',
    fontFamily: Fonts.displayBold,
  },
  sec: {},
  sh: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  shTitle: {
    fontSize: 18.5,
    fontFamily: Fonts.displayExtraBold,
    color: Colors.ink,
  },
  cntBadge: {
    height: 22,
    minWidth: 22,
    paddingHorizontal: 7,
    borderRadius: 11,
    backgroundColor: Colors.hl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cntText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
  },
  seeAll: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 36,
  },
  seeAllText: {
    fontSize: 13,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.ind,
  },
  evRowContent: {
    paddingTop: 2,
    paddingBottom: 6,
    gap: 12,
  },
  emptyEventsText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
    paddingVertical: 14,
  },
  trow: {},
  trowContent: {
    paddingTop: 2,
    paddingBottom: 12,
    gap: 12,
  },
  tk: {
    position: 'relative',
    height: 118,
    flexDirection: 'row',
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.line,
    overflow: 'hidden',
    ...Shadows.card,
  },
  tkLeft: {
    flex: 1,
    padding: 14,
  },
  tg: {
    alignSelf: 'flex-start',
    height: 22,
    paddingHorizontal: 10,
    borderRadius: 11,
    justifyContent: 'center',
  },
  tgText: {
    fontSize: 11,
    fontFamily: Fonts.bodyBold,
  },
  tkTitle: {
    fontSize: 15,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
    marginTop: 8,
    marginBottom: 4,
  },
  tkMeta: {
    fontSize: 12,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
    lineHeight: 17,
  },
  tkRight: {
    width: 98,
    borderLeftWidth: 1.5,
    borderLeftColor: Colors.line,
    borderStyle: 'dashed',
    backgroundColor: '#F8F6FE',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tkNo: {
    fontSize: 14,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
    fontVariant: ['tabular-nums'],
  },
  okPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: 21,
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: Colors.lg,
  },
  okText: {
    color: Colors.okText,
    fontSize: 10,
    fontFamily: Fonts.bodyBold,
  },
  notch: {
    position: 'absolute',
    right: 90,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.bg,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  notchTop: {
    top: -9,
  },
  notchBottom: {
    bottom: -9,
  },
});
