import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Pokedex' }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' })} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'My Favorites' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;