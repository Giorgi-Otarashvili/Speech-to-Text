import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButtonsRow } from '../components/ActionButtonsRow';
import { BottomNav } from '../components/BottomNav';
import { Header } from '../components/Header';
import { TranscriptPreview } from '../components/TranscriptPreview';

export function SpeechToTextPrototypeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.screen}>
        <Header />
        <ActionButtonsRow />
        <TranscriptPreview />
        <View style={styles.spacer} />
        <BottomNav />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  spacer: {
    flex: 1,
  },
});
