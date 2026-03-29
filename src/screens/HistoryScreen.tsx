import React from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackArrowIcon } from '../assets/icons/BackArrowIcon';
import CaretDownIcon from '../assets/CaretDown.svg';
import FlagIcon from '../assets/Group182.svg';
import PenIcon from '../assets/solar_pen-2-linear.svg';
import TrashSvg from '../assets/Trash.svg';

const PROFILE_DISPLAY_NAME_INITIAL = 'A';
const PROFILE_EMAIL = 'achi.teruashvili777@gmail.com';

const SAMPLE_SNIPPET =
  'ტრანსკრიფციის სერვისი ხმას ტექსტად გარდაქმნის სწრაფად და მარტივად. მომხმარებელს შეუძ...';

type HistoryItem = { id: string; preview: string };

type HistorySection = { title: string; items: HistoryItem[] };

function makeItems(sectionKey: string, count: number): HistoryItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${sectionKey}-${i + 1}`,
    preview: SAMPLE_SNIPPET,
  }));
}

const SECTIONS: HistorySection[] = [
  { title: 'დღეს', items: makeItems('today', 5) },
  { title: 'გუშინ', items: makeItems('yesterday', 4) },
  { title: '11 მარტი', items: makeItems('mar11', 4) },
];

type HistoryScreenProps = {
  onBack: () => void;
};

export function HistoryScreen({ onBack }: HistoryScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={[styles.headerSection, { paddingTop: insets.top }]}>
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="უკან"
            onPress={onBack}
            style={styles.sideSlot}
            hitSlop={8}
          >
            <BackArrowIcon width={20} height={20} />
          </Pressable>

          <View style={styles.profileBlock}>
            <View style={styles.avatar}>
              <Text style={styles.avatarLetter}>{PROFILE_DISPLAY_NAME_INITIAL}</Text>
            </View>
            <View style={styles.profileTextColumn}>
              <Text style={styles.email} numberOfLines={1} ellipsizeMode="tail">
                {PROFILE_EMAIL}
              </Text>
              <View style={styles.premiumBadge}>
                <Text style={styles.premiumText}>პრემიუმი</Text>
                <Text style={styles.premiumStar}>★</Text>
              </View>
            </View>
          </View>

          <Pressable style={[styles.sideSlot, styles.langSlot]} hitSlop={8}>
            <FlagIcon width={22} height={22} />
            <CaretDownIcon width={11} height={11} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 32) }}
        showsVerticalScrollIndicator
      >
        {SECTIONS.map(section => (
          <View key={section.title}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map(item => (
              <View key={item.id} style={styles.card}>
                <Pressable style={styles.cardIconBtn} hitSlop={6}>
                  <PenIcon width={24} height={24} />
                </Pressable>
                <Text style={styles.cardText} numberOfLines={2} ellipsizeMode="tail">
                  {item.preview}
                </Text>
                <Pressable style={styles.cardIconBtn} hitSlop={6}>
                  <TrashSvg width={22} height={22} />
                </Pressable>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  headerSection: {
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 57,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
  },
  sideSlot: {
    width: 36,
    height: 57,
    justifyContent: 'center',
    alignItems: 'center',
  },
  langSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    justifyContent: 'flex-end',
  },
  profileBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 0,
    paddingRight: 2,
  },
  profileTextColumn: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EBEB80',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000000',
  },
  email: {
    fontSize: 11,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'left',
  },
  premiumBadge: {
    marginTop: 2,
    alignSelf: 'flex-start',
    position: 'relative',
    backgroundColor: '#3AD2A7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    paddingRight: 10,
    borderRadius: 16,
    overflow: 'visible',
  },
  premiumStar: {
    position: 'absolute',
    top: -5,
    right: -6,
    fontSize: 11,
    lineHeight: 11,
    color: '#FDE047',
  },
  premiumText: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 9,
    fontWeight: '700',
    color: '#000000',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 10,
    marginHorizontal: 16,
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#5DADE2',
    gap: 10,
  },
  cardIconBtn: {
    padding: 2,
  },
  cardText: {
    flex: 1,
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 13,
    lineHeight: 20,
    color: '#111827',
  },
});
