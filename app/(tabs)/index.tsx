import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import WebView from 'react-native-webview';

export default function HomeScreen() {
return (
    <WebView
      style={styles.container}
      source={{ uri: 'https://nocobasenocobaselatest-production-5e5e.up.railway.app/' }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
