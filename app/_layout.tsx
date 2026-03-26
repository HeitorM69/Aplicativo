import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LogBox } from "react-native";

LogBox.ignoreAllLogs(true);

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light"/>
      <Stack screenOptions={{
        headerStyle: {backgroundColor: 'rgba(0, 174, 209, 0.74)',},
        headerShadowVisible: false,
        headerTintColor: 'rgb(255, 255, 34)'
      }}>
        <Stack.Screen name="(tabs)"
        options={{headerShown: false,}}
        />
        <Stack.Screen name="+not-found" options={{}}/>  
      </Stack>
    </>
  );
  
}
