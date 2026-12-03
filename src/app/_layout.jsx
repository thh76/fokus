import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: '#021123',
        },
        headerTintColor: '#FFF',
        drawerStyle: {
          backgroundColor: '#021123',
        },
        drawerLabelStyle: {
          color: '#FFF'
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Início',
          title: 'Início',
          headerShown: false,
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="pomodoro"
        options={{
          drawerLabel: 'Timer',
          title: '',
        }}
      />
      <Drawer.Screen
        name="tasks"
        options={{
          drawerLabel: 'Lista de Tarefas',
          title: ''
        }}
      />
      <Drawer.Screen
        name="add-task"
        options={{
          drawerLabel: 'Adicionar Tarefas',
          title: '',
          drawerItemStyle: { display: 'none' },
          headerLeft: () => {
            return (
              <Ionicons
                name="arrow-back"
                size={24}                   
                color="#FFF" 
                style={{marginLeft: 18}}
                onPress={() => router.navigate('/tasks')}
              />)
          }
        }}
      />
    </Drawer>
  )
}

