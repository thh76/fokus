import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: 'Início',
            title: 'Início',
          }}
        />
        <Drawer.Screen
          name="pomodoro"
          options={{
            drawerLabel: 'POMO',
            title: 'POMODORO'
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  )
}



/*
import { Stack } from 'expo-router';

export default function Layout() {
  return (<Stack>
    <Stack.Screen 
      name='pomodoro' 
      options={{ headerShown: false }} 
    />
  </Stack>
  )
} */

