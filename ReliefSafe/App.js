import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import StepsScreen from './src/screens/StepsScreen';
import ChecklistScreen from './src/screens/ChecklistScreen';
import ContactsScreen from './src/screens/ContactsScreen';
import { COLORS } from './src/theme/colors';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Home: { active: 'home', inactive: 'home-outline' },
  Steps: { active: 'shield-checkmark', inactive: 'shield-checkmark-outline' },
  Checklist: { active: 'checkbox', inactive: 'checkbox-outline' },
  Contacts: { active: 'call', inactive: 'call-outline' },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor={COLORS.navy} />
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={({ route }) => ({
            headerStyle: {
              backgroundColor: COLORS.navy,
              borderBottomWidth: 3,
              borderBottomColor: COLORS.amber,
            },
            headerTintColor: COLORS.white,
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 18,
              letterSpacing: 0.3,
            },
            tabBarActiveTintColor: COLORS.navy,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarStyle: {
              backgroundColor: COLORS.white,
              borderTopWidth: 1,
              borderTopColor: COLORS.border,
              paddingTop: 6,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
            tabBarIcon: ({ focused, color, size }) => {
              const iconSet = TAB_ICONS[route.name];
              const iconName = focused ? iconSet.active : iconSet.inactive;
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Home', headerTitle: 'ReliefSafe' }}
          />
          <Tab.Screen
            name="Steps"
            component={StepsScreen}
            options={{ title: 'Steps', headerTitle: 'Safety Steps' }}
          />
          <Tab.Screen
            name="Checklist"
            component={ChecklistScreen}
            options={{ title: 'Checklist', headerTitle: 'Safety Checklist' }}
          />
          <Tab.Screen
            name="Contacts"
            component={ContactsScreen}
            options={{ title: 'Contacts', headerTitle: 'Emergency Contacts' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
