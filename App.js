import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import HitungScreen from './screens/HitungScreen';
import HistoryScreen from './screens/HistoryScreen';
import DetailScreen from './screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HistoryStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Riwayat" component={HistoryScreen} options={{ title: 'Riwayat HPP' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detail HPP' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            const icons = { Beranda: '🏪', Hitung: '🧮', Riwayat: '📋' };
            return <Text style={{ fontSize: focused ? 24 : 20 }}>{icons[route.name]}</Text>;
          },
          tabBarActiveTintColor: '#1a237e',
          tabBarInactiveTintColor: '#999',
          headerStyle: { backgroundColor: '#1a237e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        })}
      >
        <Tab.Screen name="Beranda" component={HomeScreen} options={{ title: 'Beranda' }} />
        <Tab.Screen name="Hitung" component={HitungScreen} options={{ title: 'Hitung HPP' }} />
        <Tab.Screen
          name="Riwayat"
          component={HistoryStack}
          options={{ title: 'Riwayat', headerShown: false }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
