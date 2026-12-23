import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CandidateQuizModal } from '../components/CandidateQuizModal';
import { StuloWordmark } from '../components/StuloWordmark';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import {
  OpportunityKind,
  OpportunityStage,
  OrganizerListing,
} from '../types';
import { useResponsiveLayout } from '../utils/responsive';
import { AssessmentBuilderModal } from './AssessmentBuilderModal';
import { HostOpportunityModal } from './HostOpportunityModal';
import {
  OrganizerDashboardView,
  OrganizerUtilityView,
} from './OrganizerDashboardViews';
import {
  EDIT_OPPORTUNITY_SECTIONS,
  EditOpportunitySection,
  OrganizerEditorView,
} from './OrganizerEditorView';
import { OrganizerRegistrationsView } from './OrganizerRegistrationsView';

type OrganizerNavTab =
  | 'dashboard'
  | 'registrations'
  | 'edit'
  | 'stats'
  | 'roles'
  | 'emails'
  | 'discussions'
  | 'notifications';

interface OrganizerPortalScreenProps {
  listings: OrganizerListing[];
  activeListingId: string;
  initialHostModalOpen?: boolean;
  onSelectListing: (id: string) => void;
  onUpdateListing: (next: OrganizerListing) => void;
  onCreateListing: (kind: OpportunityKind) => OrganizerListing;
  onPreviewStudentEvent: (listing: OrganizerListing) => void;
  onExitToStudentApp: () => void;
  onToast: (msg: string) => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function OrganizerPortalScreen({
  listings,
  activeListingId,
  initialHostModalOpen = false,
  onSelectListing,
  onUpdateListing,
  onCreateListing,
  onPreviewStudentEvent,
  onExitToStudentApp,
  onToast,
}: OrganizerPortalScreenProps) {
  const insets = useSafeAreaInsets();
  const { width } = useResponsiveLayout();
  const isWide = width >= 840;

  const [navTab, setNavTab] = useState<OrganizerNavTab>('dashboard');
  const [editSubSection, setEditSubSection] =
    useState<EditOpportunitySection>('basic');
  const [editExpanded, setEditExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [listingPickerOpen, setListingPickerOpen] = useState(false);
  const [hostModalOpen, setHostModalOpen] = useState(initialHostModalOpen);
  const [editingStage, setEditingStage] = useState<OpportunityStage | null>(
    null
  );
  const [demoStage, setDemoStage] = useState<OpportunityStage | null>(null);

  const activeListing =
    listings.find((l) => l.id === activeListingId) ?? listings[0];

  const handleCreateOpportunity = (kind: OpportunityKind) => {
    const created = onCreateListing(kind);
    onSelectListing(created.id);
    setEditSubSection('basic');
    setNavTab('edit');
    setEditExpanded(true);
    setMobileMenuOpen(false);
    onToast(`Created draft "${created.title}" — customize & publish`);
  };

  const handleSaveStage = (updatedStage: OpportunityStage) => {
    const nextStages = activeListing.stages.map((s) =>
      s.id === updatedStage.id ? updatedStage : s
    );
    onUpdateListing({ ...activeListing, stages: nextStages });
  };

  const menuItems: {
    id: OrganizerNavTab;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid-outline' },
    {
      id: 'registrations',
      label: 'Manage Registrations',
      icon: 'people-outline',
    },
    { id: 'edit', label: 'Edit Opportunity', icon: 'create-outline' },
    { id: 'stats', label: 'Opportunity Stats', icon: 'bar-chart-outline' },
    { id: 'roles', label: 'Manage Roles', icon: 'shield-checkmark-outline' },
    { id: 'emails', label: 'Manage Emails', icon: 'mail-outline' },
    { id: 'discussions', label: 'Discussions', icon: 'chatbubbles-outline' },
    {
      id: 'notifications',
      label: 'Manage Notifications',
      icon: 'notifications-outline',
    },
  ];

  const renderSidebarContent = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.sidebarInner}
    >
      {/* Role Header Badge Matching Canva Screen 6 */}
      <View style={styles.roleBanner}>
        <Text style={styles.roleEyebrow}>You’re viewing as:</Text>
        <Text style={styles.roleTitle}>Organizer</Text>
      </View>

      <Pressable onPress={onExitToStudentApp} style={styles.backToOppLink}>
        <Ionicons name="arrow-back" size={15} color={PURPLE_CTA} />
        <Text style={styles.backToOppText}>Opportunities (Student App)</Text>
      </Pressable>

      {/* Active Listing Switcher */}
      <Pressable
        onPress={() => setListingPickerOpen((p) => !p)}
        style={styles.listingSelector}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.selectorEyebrow}>ACTIVE LISTING</Text>
          <Text style={styles.selectorTitle} numberOfLines={1}>
            {activeListing.title}
          </Text>
        </View>
        <Ionicons
          name={listingPickerOpen ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={Colors.grey}
        />
      </Pressable>

      {listingPickerOpen && (
        <View style={styles.selectorMenu}>
          {listings.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => {
                onSelectListing(item.id);
                setListingPickerOpen(false);
              }}
              style={[
                styles.selectorItem,
                item.id === activeListing.id && styles.selectorItemActive,
              ]}
            >
              <Text
                style={[
                  styles.selectorItemText,
                  item.id === activeListing.id && {
                    color: PURPLE_CTA,
                    fontFamily: Fonts.displayBold,
                  },
                ]}
                numberOfLines={1}
              >
                {item.title}
              </Text>
              <Text style={styles.selectorItemKind}>{item.kind}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Primary Sidebar Links */}
      <View style={styles.menuList}>
        {menuItems.map((m) => {
          const active = navTab === m.id;
          const isEdit = m.id === 'edit';
          return (
            <View key={m.id}>
              <Pressable
                onPress={() => {
                  if (isEdit) {
                    setEditExpanded((e) => !e);
                  }
                  setNavTab(m.id);
                  if (!isEdit && !isWide) setMobileMenuOpen(false);
                }}
                style={[
                  styles.menuItem,
                  active && styles.menuItemActive,
                  Platform.OS === 'web' &&
                    ({ outlineStyle: 'none' } as ViewStyle),
                ]}
              >
                <Ionicons
                  name={m.icon}
                  size={17}
                  color={active ? PURPLE_CTA : '#4B5563'}
                />
                <Text
                  style={[
                    styles.menuItemText,
                    active && styles.menuItemTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {m.label}
                </Text>
                {isEdit && (
                  <Ionicons
                    name={editExpanded ? 'chevron-down' : 'chevron-forward'}
                    size={15}
                    color={Colors.grey}
                  />
                )}
              </Pressable>

              {/* Expandable Edit Opportunity Submenu (All 8 Items) */}
              {isEdit && editExpanded && (
                <View style={styles.subMenuList}>
                  {EDIT_OPPORTUNITY_SECTIONS.map((sub) => {
                    const subActive =
                      navTab === 'edit' && editSubSection === sub.id;
                    return (
                      <Pressable
                        key={sub.id}
                        onPress={() => {
                          setNavTab('edit');
                          setEditSubSection(sub.id);
                          if (!isWide) setMobileMenuOpen(false);
                        }}
                        style={[
                          styles.subMenuItem,
                          subActive && styles.subMenuItemActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.subMenuText,
                            subActive && styles.subMenuTextActive,
                          ]}
                        >
                          {sub.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </View>

      <Pressable
        onPress={() => {
          setMobileMenuOpen(false);
          setHostModalOpen(true);
        }}
        style={styles.sidebarHostBtn}
      >
        <Ionicons name="add-circle-outline" size={18} color={Colors.white} />
        <Text style={styles.sidebarHostBtnText}>Host an Opportunity</Text>
      </Pressable>
    </ScrollView>
  );

  return (
    <View style={styles.root}>
      {/* Top Portal App Bar */}
      <View
        style={[
          styles.topBar,
          { paddingTop: Math.max(insets.top, 10) },
        ]}
      >
        <View style={styles.topBarLeft}>
          {!isWide && (
            <Pressable
              onPress={() => setMobileMenuOpen((v) => !v)}
              accessibilityLabel="Toggle Organizer Menu"
              style={styles.menuHamburger}
            >
              <Ionicons
                name={mobileMenuOpen ? 'close' : 'menu'}
                size={21}
                color={Colors.white}
              />
            </Pressable>
          )}
          <StuloWordmark
            width={isWide ? 88 : 72}
            height={isWide ? 30 : 25}
            color={Colors.white}
          />
          {isWide && (
            <View style={styles.portalPill}>
              <Text style={styles.portalPillText}>ORGANIZER PORTAL</Text>
            </View>
          )}
        </View>

        <View style={styles.topBarRight}>
          <Pressable
            onPress={() => setHostModalOpen(true)}
            style={styles.topBarHostBtn}
          >
            <Ionicons name="add" size={16} color={PURPLE_CTA} />
            <Text style={styles.topBarHostText}>Host</Text>
          </Pressable>
          <Pressable
            onPress={onExitToStudentApp}
            style={styles.topBarSwitchBtn}
          >
            <Ionicons name="swap-horizontal" size={15} color={Colors.white} />
            <Text style={styles.topBarSwitchText}>
              {isWide ? 'Student App' : 'Student'}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Main Split Workspace: Fixed Sidebar (Desktop) + Content */}
      <View style={styles.workspace}>
        {isWide && <View style={styles.desktopSidebar}>{renderSidebarContent()}</View>}

        <View style={styles.mainPane}>
          {navTab === 'dashboard' && (
            <OrganizerDashboardView
              listing={activeListing}
              isWide={isWide}
              onUpdateListing={onUpdateListing}
              onOpenPreview={() => onPreviewStudentEvent(activeListing)}
              onOpenHostModal={() => setHostModalOpen(true)}
              onOpenRegistrations={() => setNavTab('registrations')}
              onToast={onToast}
            />
          )}

          {navTab === 'registrations' && (
            <OrganizerRegistrationsView
              listing={activeListing}
              isWide={isWide}
              onUpdateListing={onUpdateListing}
              onOpenStageBuilder={(st) => setEditingStage(st)}
              onToast={onToast}
            />
          )}

          {navTab === 'edit' && (
            <OrganizerEditorView
              key={activeListing.id}
              listing={activeListing}
              section={editSubSection}
              onChangeSection={setEditSubSection}
              onSaveListing={onUpdateListing}
              onOpenStageBuilder={(st) => setEditingStage(st)}
              onToast={onToast}
            />
          )}

          {(navTab === 'stats' ||
            navTab === 'roles' ||
            navTab === 'emails' ||
            navTab === 'discussions' ||
            navTab === 'notifications') && (
            <OrganizerUtilityView
              section={navTab}
              listing={activeListing}
              onToast={onToast}
            />
          )}
        </View>

        {/* Mobile Drawer Overlay */}
        {!isWide && mobileMenuOpen && (
          <View style={styles.mobileDrawerOverlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => setMobileMenuOpen(false)}
            />
            <View style={styles.mobileDrawer}>{renderSidebarContent()}</View>
          </View>
        )}
      </View>

      {/* Mobile App Bottom Tab Bar */}
      {!isWide && (
        <View
          style={[
            styles.mobileBottomNav,
            { paddingBottom: Math.max(insets.bottom, 8) },
          ]}
        >
          {(
            [
              { id: 'dashboard', label: 'Dashboard', icon: 'grid-outline' },
              {
                id: 'registrations',
                label: 'Registrations',
                icon: 'people-outline',
              },
              { id: 'edit', label: 'Edit', icon: 'create-outline' },
              { id: 'stats', label: 'Stats', icon: 'bar-chart-outline' },
            ] as const
          ).map((item) => {
            const active = navTab === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  setNavTab(item.id);
                  setMobileMenuOpen(false);
                }}
                style={styles.mobileNavBtn}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
              >
                <View
                  style={[
                    styles.mobileNavTopBar,
                    active && styles.mobileNavTopBarActive,
                  ]}
                />
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={active ? PURPLE_CTA : '#6B7280'}
                />
                <Text
                  style={[
                    styles.mobileNavText,
                    active && styles.mobileNavTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => setMobileMenuOpen((v) => !v)}
            style={styles.mobileNavBtn}
            accessibilityLabel="More organizer tools"
          >
            <View
              style={[
                styles.mobileNavTopBar,
                (mobileMenuOpen ||
                  navTab === 'roles' ||
                  navTab === 'emails' ||
                  navTab === 'discussions' ||
                  navTab === 'notifications') &&
                  styles.mobileNavTopBarActive,
              ]}
            />
            <Ionicons
              name="ellipsis-horizontal"
              size={20}
              color={mobileMenuOpen ? PURPLE_CTA : '#6B7280'}
            />
            <Text style={styles.mobileNavText}>More</Text>
          </Pressable>
        </View>
      )}

      {/* Host Opportunity Modal & Assessment Stage Builder & Live Quiz Demo */}
      <HostOpportunityModal
        visible={hostModalOpen}
        onClose={() => setHostModalOpen(false)}
        onSelectCreateKind={handleCreateOpportunity}
        onOpenDashboard={() => {
          setHostModalOpen(false);
          setNavTab('dashboard');
        }}
      />

      <AssessmentBuilderModal
        visible={editingStage !== null}
        stage={editingStage}
        onClose={() => setEditingStage(null)}
        onSaveStage={handleSaveStage}
        onPlayDemo={(st) => {
          setEditingStage(null);
          setDemoStage(st);
        }}
        onToast={onToast}
      />

      <CandidateQuizModal
        visible={demoStage !== null}
        stage={demoStage}
        eventTitle={activeListing.title}
        onClose={() => setDemoStage(null)}
        onSubmitQuiz={() => {
          setDemoStage(null);
          onToast('Demo assessment completed!');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7F6FC',
  },
  topBar: {
    backgroundColor: '#1E0C47',
    paddingHorizontal: 16,
    paddingBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
    minWidth: 0,
  },
  menuHamburger: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  portalPill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  portalPillText: {
    fontSize: 10,
    letterSpacing: 0.7,
    fontFamily: Fonts.displayBold,
    color: '#E9D5FF',
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topBarHostBtn: {
    height: 34,
    paddingHorizontal: 11,
    borderRadius: 10,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  topBarHostText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  topBarSwitchBtn: {
    height: 34,
    paddingHorizontal: 11,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  topBarSwitchText: {
    fontSize: 12,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  workspace: {
    flex: 1,
    flexDirection: 'row',
    position: 'relative',
  },
  desktopSidebar: {
    width: 256,
    backgroundColor: Colors.white,
    borderRightWidth: 1,
    borderRightColor: '#EAE7F2',
  },
  sidebarInner: {
    padding: 14,
    gap: 10,
    paddingBottom: 32,
  },
  roleBanner: {
    backgroundColor: PURPLE_SOFT,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  roleEyebrow: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: Colors.grey,
  },
  roleTitle: {
    fontSize: 15,
    fontFamily: Fonts.displayExtraBold,
    color: PURPLE_CTA,
  },
  backToOppLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  backToOppText: {
    fontSize: 12.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  listingSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    backgroundColor: '#FAF9FE',
  },
  selectorEyebrow: {
    fontSize: 9.5,
    letterSpacing: 0.6,
    fontFamily: Fonts.displayBold,
    color: Colors.grey,
  },
  selectorTitle: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  selectorMenu: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    padding: 4,
    gap: 2,
    ...Shadows.pill,
  },
  selectorItem: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  selectorItemActive: {
    backgroundColor: '#F5F3FF',
  },
  selectorItemText: {
    flex: 1,
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: DARK_INK,
  },
  selectorItemKind: {
    fontSize: 10.5,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  menuList: {
    gap: 4,
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 11,
    borderRadius: 10,
  },
  menuItemActive: {
    backgroundColor: PURPLE_SOFT,
  },
  menuItemText: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.bodySemiBold,
    color: '#374151',
  },
  menuItemTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  subMenuList: {
    paddingLeft: 32,
    paddingVertical: 4,
    gap: 2,
  },
  subMenuItem: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  subMenuItemActive: {
    backgroundColor: '#F5F3FF',
  },
  subMenuText: {
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: '#4B5563',
  },
  subMenuTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
  sidebarHostBtn: {
    marginTop: 10,
    height: 42,
    borderRadius: 12,
    backgroundColor: PURPLE_CTA,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sidebarHostBtnText: {
    fontSize: 13,
    fontFamily: Fonts.displayBold,
    color: Colors.white,
  },
  mainPane: {
    flex: 1,
    minWidth: 0,
  },
  mobileDrawerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(19, 16, 38, 0.45)',
    flexDirection: 'row',
    zIndex: 30,
  },
  mobileDrawer: {
    width: 272,
    height: '100%',
    backgroundColor: Colors.white,
    borderRightWidth: 1,
    borderRightColor: '#EAE7F2',
  },
  mobileBottomNav: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#EAE7F2',
    paddingHorizontal: 6,
  },
  mobileNavBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    paddingBottom: 2,
    gap: 2,
    position: 'relative',
  },
  mobileNavTopBar: {
    position: 'absolute',
    top: 0,
    width: 26,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: 'transparent',
  },
  mobileNavTopBarActive: {
    backgroundColor: PURPLE_CTA,
  },
  mobileNavText: {
    fontSize: 10.5,
    fontFamily: Fonts.bodyMedium,
    color: '#6B7280',
  },
  mobileNavTextActive: {
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
});
