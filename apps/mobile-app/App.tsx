import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { ConvexClientProvider } from './ConvexClientProvider';
import { api, useQuery } from '@repo/convex/client';
import { Test } from './Test';

export default function App() {
  return (
    <ConvexClientProvider>
      <View>
        <Test />
      </View>
    </ConvexClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
