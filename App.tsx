import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { prefetchPokemons } from './src/hooks/usePokemon';
import AjustesScreen from './src/screens/AjustesScreen';
import DetallePokemonScreen from './src/screens/DetallePokemonScreen';
import HomeScreen from './src/screens/HomeScreen';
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
        headerStyle: { backgroundColor: '#2a75bb' },
        headerTintColor: '#ffcb05',
        headerTitleStyle: { fontWeight: 'bold' },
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
    prefetchPokemons().catch(() => null);
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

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
          headerStyle: { backgroundColor: '#2a75bb' },
          headerTintColor: '#ffcb05',
          headerTitleStyle: { fontWeight: '700' },
          tabBarActiveTintColor: '#2a75bb',
          tabBarInactiveTintColor: '#6f7987',
          tabBarStyle: {
            backgroundColor: '#ffcb05',
            borderTopColor: '#d5a900',
            borderTopWidth: 1,
            height: 64,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontWeight: '700',
            fontSize: 12,
          },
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
