import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SpeechToTextPrototypeScreen } from './src/screens/SpeechToTextPrototypeScreen';

function App() {
  return (
    <SafeAreaProvider>
      <SpeechToTextPrototypeScreen />
    </SafeAreaProvider>
  );
}

export default App;
