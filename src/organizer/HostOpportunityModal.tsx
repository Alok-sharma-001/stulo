import React, { useEffect, useState } from 'react';
import {
  Modal,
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
import {
  HOST_MAIN_OPTIONS,
  HOST_OPPORTUNITY_SUBCATEGORIES,
  HostOptionMeta,
} from '../data/organizerMockData';
import { Colors, Shadows } from '../theme/colors';
import { Fonts } from '../theme/typography';
import { OpportunityKind } from '../types';

interface HostOpportunityModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectCreateKind: (kind: OpportunityKind) => void;
  onOpenDashboard: () => void;
}

const DARK_INK = '#131026';
const PURPLE_CTA = '#3B198C';
const PURPLE_SOFT = '#EDE9FE';

export function HostOpportunityModal({
  visible,
  onClose,
  onSelectCreateKind,
  onOpenDashboard,
}: HostOpportunityModalProps) {
  const insets = useSafeAreaInsets();
  const [subMenuOpen, setSubMenuOpen] = useState(false);

  useEffect(() => {
    if (visible) setSubMenuOpen(false);
  }, [visible]);

  const handleOptionPress = (item: HostOptionMeta) => {
    if (item.kind === 'opportunity_menu') {
      setSubMenuOpen(true);
      return;
    }
    if (item.kind === 'dashboard') {
      onClose();
      onOpenDashboard();
      return;
    }
    onClose();
    onSelectCreateKind(item.kind);
  };

  const options = subMenuOpen
    ? HOST_OPPORTUNITY_SUBCATEGORIES
    : HOST_MAIN_OPTIONS;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <View
          style={[
            styles.card,
            { marginBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          {/* Modal Header */}
          <View style={styles.header}>
            {subMenuOpen ? (
              <Pressable
                onPress={() => setSubMenuOpen(false)}
                accessibilityLabel="Back to Host options"
                style={styles.headerBackBtn}
              >
                <Ionicons name="chevron-back" size={20} color={DARK_INK} />
                <Text style={styles.headerTitle}>Opportunity</Text>
              </Pressable>
            ) : (
              <Text style={styles.headerTitle}>Host an Opportunity</Text>
            )}

            <Pressable
              onPress={onClose}
              accessibilityLabel="Close Host an Opportunity"
              style={styles.closeBtn}
            >
              <Ionicons name="close" size={20} color={Colors.grey} />
            </Pressable>
          </View>

          {/* Info Banner (Main Menu) */}
          {!subMenuOpen && (
            <View style={styles.infoBanner}>
              <Ionicons name="megaphone-outline" size={16} color={PURPLE_CTA} />
              <Text style={styles.infoBannerText}>
                Looking to hire? Start by posting a job or internship.
              </Text>
            </View>
          )}

          {/* Options List */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          >
            {options.map((item) => {
              const isActionGroup =
                item.kind === 'opportunity_menu' || item.kind === 'dashboard';
              return (
                <Pressable
                  key={item.title}
                  onPress={() => handleOptionPress(item)}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.optionRow,
                    pressed && styles.optionRowPressed,
                    Platform.OS === 'web' &&
                      ({ outlineStyle: 'none' } as ViewStyle),
                  ]}
                >
                  <View
                    style={[
                      styles.iconTile,
                      item.kind === 'dashboard' && styles.iconTileSolid,
                    ]}
                  >
                    <Ionicons
                      name={item.icon as keyof typeof Ionicons.glyphMap}
                      size={19}
                      color={
                        item.kind === 'dashboard' ? Colors.white : PURPLE_CTA
                      }
                    />
                  </View>

                  <View style={styles.optionCopy}>
                    <Text style={styles.optionTitle}>{item.title}</Text>
                    <Text style={styles.optionSub}>{item.subtitle}</Text>
                  </View>

                  {isActionGroup ? (
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={Colors.grey}
                    />
                  ) : (
                    <View style={styles.startChip}>
                      <Text style={styles.startChipText}>Create</Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(19, 16, 38, 0.56)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '86%',
    backgroundColor: Colors.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    overflow: 'hidden',
    ...Shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1EFF8',
  },
  headerBackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: Fonts.displayExtraBold,
    color: DARK_INK,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F6F4FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBanner: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: PURPLE_SOFT,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12.5,
    fontFamily: Fonts.bodyMedium,
    color: PURPLE_CTA,
  },
  listContent: {
    padding: 16,
    gap: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EAE7F2',
    backgroundColor: Colors.white,
  },
  optionRowPressed: {
    backgroundColor: '#F8F7FC',
    borderColor: '#C4B5FD',
  },
  iconTile: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F4F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTileSolid: {
    backgroundColor: PURPLE_CTA,
  },
  optionCopy: {
    flex: 1,
    minWidth: 0,
  },
  optionTitle: {
    fontSize: 14.5,
    fontFamily: Fonts.displayBold,
    color: DARK_INK,
  },
  optionSub: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: Fonts.bodyRegular,
    color: Colors.grey,
  },
  startChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: PURPLE_SOFT,
  },
  startChipText: {
    fontSize: 11.5,
    fontFamily: Fonts.displayBold,
    color: PURPLE_CTA,
  },
});
