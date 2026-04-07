import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/Login/LoginScreen.tsx';
import MainScreen from './screens/Main/MainScreen.tsx';
import MoreScreen from './screens/More/MoreScreen.tsx';
import RewardsScreen from './screens/Rewards/RewardsScreen.tsx';
import ShopScreen from './screens/Shop/ShopScreen.tsx';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const AuthContainer = () => {
  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Main" component={MainScreen} />
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{ headerShown: true, headerTitle: 'Login' }}
      />
    </Stack.Navigator>
  );
};

const App = (): React.JSX.Element => {
  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="transparent" translucent />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#2563eb',
            tabBarInactiveTintColor: '#9ca3af',
          }}
        >
          <Tab.Screen name="Main" component={AuthContainer} />
          <Tab.Screen name="Shop" component={ShopScreen} />
          <Tab.Screen name="Reward" component={RewardsScreen} />
          <Tab.Screen name="More" component={MoreScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
