import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AudioFileIcon } from '../assets/icons/AudioFileIcon';
import { MicFilledIcon } from '../assets/icons/MicFilledIcon';
import { YoutubeIcon } from '../assets/icons/YoutubeIcon';

function BottomNavItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Pressable style={styles.item}>
      <View style={active ? styles.activeIconCircle : styles.iconPlain}>
        {icon}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

export function BottomNav() {
  return (
    <View style={styles.wrapper}>
      <BottomNavItem icon={<AudioFileIcon width={26} height={26} />} label="აუდიო ფაილი" />
      <BottomNavItem icon={<MicFilledIcon width={24} height={24} />} label="ჩაწერა" active />
      <BottomNavItem icon={<YoutubeIcon width={30} height={22} />} label="YouTube Link" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 92,
    borderTopWidth: 1,
    borderTopColor: '#E5E8EE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  item: {
    alignItems: 'center',
    gap: 6,
  },
  iconPlain: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2E95E8',
  },
  label: {
    fontFamily: 'BPGNinoMtavruli',
    fontWeight: '700',
    fontSize: 12,
    color: '#4B5563',
  },
});
