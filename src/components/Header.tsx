import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ListIcon } from '../assets/icons/ListIcon';
import VoiceTextSwapIcon from '../assets/Vector-4.svg';

type HeaderProps = {
  onMenuPress?: () => void;
};

export function Header({ onMenuPress }: HeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>ხმა</Text>
        <VoiceTextSwapIcon width={18} height={14} style={styles.titleIcon} />
        <Text style={styles.title}>ტექსტი</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="მენიუ"
        style={styles.menuButton}
        onPress={onMenuPress}
      >
        <ListIcon width={26} height={26} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 64,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E8EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontFamily: 'BPGNinoMtavruli',
    fontWeight: '700',
    fontSize: 16,
    color: '#0F1A2C',
  },
  titleIcon: {
    marginTop: 1,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
