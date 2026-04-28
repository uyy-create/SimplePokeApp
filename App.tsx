import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import DetallePokemonScreen from './src/screens/DetallePokemonScreen';
import HomeScreen from './src/screens/HomeScreen';
import AjustesScreen from './src/screens/AjustesScreen';
import PokedexScreen from './src/screens/PokedexScreen';
import SplashScreen from './src/screens/SplashScreen';
import { HomeStackParamList, MainTabParamList } from './src/types/navigation';

import { AJUSTES_SCREEN, DETALLE_SCREEN, HOME_TAB_STACK, POKEDEX_SCREEN } from './src/constants/navigation';


const Stack = createNativeStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function PokedexStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={POKEDEX_SCREEN}
      screenOptions={{
        headerStyle: { backgroundColor: '#f4511e' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' }
      }}
    >
      <Stack.Screen name={POKEDEX_SCREEN} component={PokedexScreen} options={{ title: 'Pokedex' }} />
      <Stack.Screen name={DETALLE_SCREEN} component={DetallePokemonScreen} options={{ title: 'Detalle Pokemon' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName={HOME_TAB_STACK}
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: '#6a2f85',
          tabBarInactiveTintColor: '#777',
          tabBarIcon: ({ color, size }) => {
            if (route.name === HOME_TAB_STACK) {
              return <Ionicons name="home" size={size} color={color} />;
            }

            if (route.name === POKEDEX_SCREEN) {
              return <Ionicons name="book" size={size} color={color} />;
            }

            return <Ionicons name="settings" size={size} color={color} />;
          }
        })}
      >
        <Tab.Screen
          name={HOME_TAB_STACK}
          component={HomeScreen}
          options={{ title: 'Home' }}
        />
        <Tab.Screen
          name={POKEDEX_SCREEN}
          component={PokedexStackNavigator}
          options={{ headerShown: false, title: 'Pokedex' }}
        />
        <Tab.Screen
          name={AJUSTES_SCREEN}
          component={AjustesScreen}
          options={{ title: 'Ajustes' }}
        />
      </Tab.Navigator>
    </NavigationContainer>

  );
}
