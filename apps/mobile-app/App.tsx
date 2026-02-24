import { View } from 'react-native';
import { ConvexClientProvider } from './ConvexClientProvider';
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
