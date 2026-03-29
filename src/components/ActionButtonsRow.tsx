import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PlusIcon } from '../assets/icons/PlusIcon';
import { SettingsIcon } from '../assets/icons/SettingsIcon';

type ActionButtonsRowProps = {
  onPressSettings?: () => void;
};

export function ActionButtonsRow({ onPressSettings }: ActionButtonsRowProps) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.primaryButton}>
        <PlusIcon width={14} height={14} />
        <Text style={styles.primaryButtonText}>ახალის გახსნა</Text>
      </Pressable>
      <Pressable style={styles.secondaryButton} onPress={onPressSettings}>
        <SettingsIcon width={14} height={14} />
        <Text style={styles.secondaryButtonText}>პარამეტრები</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 10,
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: '#2E95E8',
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 36,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'BPGNinoMtavruli',
  },
  secondaryButton: {
    borderColor: '#9AB6CF',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 36,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#20567D',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'BPGNinoMtavruli',
  },
});
