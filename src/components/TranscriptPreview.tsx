import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MicOutlineIcon } from '../assets/icons/MicOutlineIcon';

export function TranscriptPreview() {
  return (
    <View style={styles.wrapper}>
      <MicOutlineIcon width={20} height={20} />
      <Text style={styles.text}>დაიწყე ჩაწერა...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 24,
    fontWeight: '400',
    color: '#3B3F47',
    fontFamily: 'BPGNinoMtavruli',
  },
});
