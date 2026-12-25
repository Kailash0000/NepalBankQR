import React from 'react';
import {useColorScheme} from 'react-native';
import {DarkTheme, DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {useColors} from './src/components/ui';
import Home from './src/screens/HomeScreen';
import Form from './src/screens/GenerateQRScreen';
import Preview from './src/screens/QRPreviewScreen';
import Saved from './src/screens/MyQRCodesScreen';
import Settings from './src/screens/SettingsScreen';
import {Routes} from './src/types/BankAccount';

const Stack = createNativeStackNavigator<Routes>();
const Tab = createBottomTabNavigator();
function Tabs() {
  return (
    <Tab.Navigator screenOptions={{tabBarIcon: () => null, tabBarIconStyle: {display: 'none'}, tabBarLabelStyle: {fontSize: 14}}}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="My QR Codes" component={Saved} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}
export default function App() {
  const c = useColors();
  const base = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={{...base, colors: {...base.colors, background: c.bg, card: c.card, primary: c.main, text: c.text}}}>
        <Stack.Navigator>
          <Stack.Screen name="Tabs" component={Tabs} options={{headerShown: false}} />
          <Stack.Screen name="Form" component={Form} options={{title: 'Account details'}} />
          <Stack.Screen name="Preview" component={Preview} options={{title: 'Your QR'}} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
