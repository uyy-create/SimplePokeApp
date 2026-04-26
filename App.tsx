import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import DetallePokemonScreen from './src/screens/DetallePokemonScreen';
import HomeScreen from './src/screens/HomeScreen';
import { HomeStackParamList } from './src/types/navigation';

import { DETALLE_SCREEN, HOME_SCREEN } from './src/constants/navigation';


const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={HOME_SCREEN}
        screenOptions={{
          headerStyle: { backgroundColor: '#f4511e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' }
        }}>

        <Stack.Screen name={HOME_SCREEN} component={HomeScreen} options={{title: 'PokeApp'}} />
        <Stack.Screen name={DETALLE_SCREEN} component={DetallePokemonScreen} options={{title: 'Detalle Pokemon'}} />
      </Stack.Navigator>
    </NavigationContainer>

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


