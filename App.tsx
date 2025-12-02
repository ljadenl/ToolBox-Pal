//App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import mobileAds from 'react-native-google-mobile-ads';


import Tabs from './app/Tabs';
import HomeScreen from './app/HomeScreen';
import LevelScreen from './app/components/AccLevelScreen'; // create these as needed
import SocketSizeScreen from './app/components/SocketSizeScreen';
import CompassScreen from './app/components/CompassScreen';

const Stack = createNativeStackNavigator();


mobileAds()
  .setRequestConfiguration({
    testDeviceIdentifiers: ['00008150-001605490A38401C'], // you'll add your real device ID next
  })
  .then(() => {
    mobileAds().initialize();
  });


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={Tabs} 
          options={{ headerShown: false, title: 'ToolBoxPal' }} 
        />
        <Stack.Screen name="Level" component={LevelScreen} />
        <Stack.Screen name="Socket Size" component={SocketSizeScreen} />
        <Stack.Screen name="Compass" component={CompassScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
