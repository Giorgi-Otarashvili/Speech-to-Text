import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButtonsRow } from '../components/ActionButtonsRow';
import { SettingsBottomSheet } from '../components/SettingsBottomSheet';
import { BottomNav, BottomNavMode } from '../components/BottomNav';
import { Header } from '../components/Header';
import { TranscriptPreview } from '../components/TranscriptPreview';
import { PlayCircleIcon } from '../assets/icons/PlayCircleIcon';
import { TimelineDotIcon } from '../assets/icons/TimelineDotIcon';

type SpeechToTextPrototypeScreenProps = {
  onOpenHistory?: () => void;
};

export function SpeechToTextPrototypeScreen({ onOpenHistory }: SpeechToTextPrototypeScreenProps) {
  const [mode, setMode] = useState<BottomNavMode>('idle');
  const [playbackPlaying, setPlaybackPlaying] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (mode !== 'recorded') {
      setPlaybackPlaying(false);
    }
  }, [mode]);

  const handleRecordPress = useCallback(() => {
    setMode(prev => {
      if (prev === 'idle') {
        return 'recording';
      }
      if (prev === 'recording') {
        return 'recorded';
      }
      return 'recording';
    });
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.screen}>
        <Header onMenuPress={onOpenHistory} />

        <ActionButtonsRow onPressSettings={() => setSettingsOpen(true)} />

        {mode === 'idle' && <TranscriptPreview />}

        {mode === 'recording' && (
          <View style={styles.recordingBanner}>
            <Text style={styles.recordingBannerText}>ჩანაწერის პროცესი დაწყებულია...</Text>
          </View>
        )}

        {mode === 'recorded' && (
          <View style={styles.recordedColumn}>
            <ScrollView
              style={styles.transcriptScroll}
              contentContainerStyle={styles.transcriptScrollContent}
              showsVerticalScrollIndicator
            >
              <Text style={styles.transcriptText}>
                ტრანსკრიფტის ტექსტის სახის ტექსტის გარდაქმნის ძალიან გრძელი ნიმუშია, რომელიც ილუსტრირებისთვის გამოიყენება.
                ტრანსკრიფტის სერვისი ხმას ტექსტად გარდაქმნის ნეირონული მოდელის საშუალებით და გამოიყენება ინტერვიუების,
                შეხვედრების, აუდიოცესტების და სხვა ჩანაწერების გადასაყვანად ტექსტურ ფორმატში. მომხმარებელს შეუძლია
                დაარედაქტიროს მიღებული ტექსტი, მონიშნოს მნიშვნელოვანი ადგილები და შეინახოს როგორც საბოლოო დოკუმენტი.
              კრიფტის ტექსტის სახის ტექსტის გარდაქმნის ძალიან გრძელი ნიმუშია, რომელიც ილუსტრირებისთვის გამოიყენება.
                ტრანსკრიფტის სერვისი ხმას ტექსტად გარდაქმნის ნეირონული მოდელის საშუალებით და გამოიყენება ინტერვიუების,
                შეხვედრების, აუდიოცესტების და სხვა ჩანაწერების გადასაყვანად ტექსტურ ფორმატში. მომხმარებელს შეუძლია
                დაარედაქტიროს მიღებული ტექსტი, მონიშნოს მნიშვნელოვანი ადგილები და შეინახოს როგორც საბოლოო დოკუმენტი.კრიფტის ტექსტის სახის ტექსტის გარდაქმნის ძალიან გრძელი ნიმუშია, რომელიც ილუსტრირებისთვის გამოიყენება.
                ტრანსკრიფტის სერვისი ხმას ტექსტად გარდაქმნის ნეირონული მოდელის საშუალებით და გამოიყენება ინტერვიუების,
                შეხვედრების, აუდიოცესტების და სხვა ჩანაწერების გადასაყვანად ტექსტურ ფორმატში. მომხმარებელს შეუძლია
                დაარედაქტიროს მიღებული ტექსტი, მონიშნოს მნიშვნელოვანი ადგილები და შეინახოს როგორც საბოლოო დოკუმენტი.
                </Text>
            </ScrollView>

            <View style={styles.playerContainer}>
              <View style={styles.playerTopRow}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={playbackPlaying ? 'დაპაუზება' : 'დაკვრა'}
                  onPress={() => setPlaybackPlaying(v => !v)}
                  style={styles.playButton}
                >
                  <PlayCircleIcon width={55} height={55} playing={playbackPlaying} />
                </Pressable>

                <View style={styles.sliderColumn}>
                  <View style={styles.trackWrap}>
                    <View style={styles.trackBar} />
                    <View style={styles.thumbWrap}>
                      <TimelineDotIcon width={14} height={14} />
                    </View>
                  </View>
                  <Text style={styles.playerTimeBelow}>00:00</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {mode !== 'recorded' && <View style={styles.spacer} />}
        <BottomNav mode={mode} onRecordPress={handleRecordPress} />
      </View>

      <SettingsBottomSheet visible={settingsOpen} onClose={() => setSettingsOpen(false)} />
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
  recordingBanner: {
    marginTop: 18,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#E6F2FF',
  },
  recordingBannerText: {
    fontFamily: 'BPGNinoMtavruli',
    fontWeight: '700',
    fontSize: 14,
    color: '#20567D',
  },
  recordedColumn: {
    flex: 1,
    marginTop: 12,
    marginHorizontal: 16,
  },
  transcriptScroll: {
    flex: 1,
  },
  transcriptScrollContent: {
    paddingBottom: 12,
  },
  transcriptText: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 14,
    lineHeight: 22,
    color: '#111827',
  },
  playerContainer: {
    marginTop: 12,
  },
  playerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  playButton: {
    borderRadius: 999,
  },
  sliderColumn: {
    flex: 1,
    marginLeft: 16,
  },
  trackWrap: {
    height: 14,
    width: '100%',
    justifyContent: 'center',
  },
  trackBar: {
    height: 5,
    width: '100%',
    borderRadius: 2.5,
    backgroundColor: '#D9D9D9',
  },
  thumbWrap: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  playerTimeBelow: {
    marginTop: 4,
    alignSelf: 'flex-start',
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 12,
    color: '#4B5563',
  },
});
