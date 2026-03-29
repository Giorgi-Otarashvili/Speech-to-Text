import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { SpeechToTextPrototypeScreen } from './src/screens/SpeechToTextPrototypeScreen';

function App() {
  const [route, setRoute] = useState<'main' | 'history'>('main');

  return (
    <SafeAreaProvider>
      {route === 'main' ? (
        <SpeechToTextPrototypeScreen onOpenHistory={() => setRoute('history')} />
      ) : (
        <HistoryScreen onBack={() => setRoute('main')} />
      )}
    </SafeAreaProvider>
  );
}

export default App;
