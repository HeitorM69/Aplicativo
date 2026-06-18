// 1. Adicione esta importação no topo do ficheiro:
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    // 2. Envolva toda a sua navegação com este componente. 
    // O style={{ flex: 1 }} é OBRIGATÓRIO, senão o ecrã fica em branco!
    <GestureHandlerRootView style={{ flex: 1 }}>
      
      <Stack screenOptions={{ headerShown: false }}>
        {/* As suas rotas já existentes ficam aqui dentro */}
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
      </Stack>

    </GestureHandlerRootView>
  );
}