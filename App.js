import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ContactsScreen from './src/screens/ContactsScreen';
import ResponderScreen from './src/screens/ResponderScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700', color: colors.text },
        headerShadowVisible: false,
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          headerStyle: { backgroundColor: colors.background },
        }}
      />
      <Stack.Screen
        name="Contacts"
        component={ContactsScreen}
        options={{
          title: 'Emergency Contacts',
          headerStyle: { backgroundColor: colors.background },
        }}
      />
      <Stack.Screen
        name="Responder"
        component={ResponderScreen}
        options={{
          title: 'Responder View',
          headerStyle: { backgroundColor: colors.background },
        }}
      />
    </Stack.Navigator>
  );
}

function TabBarIcon({ name, focused, color }) {
  return (
    <View style={[styles.tabIconWrap, focused && styles.tabIconWrapActive]}>
      <Ionicons name={name} size={22} color={color} />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={colors.background} />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.surface,
            text: colors.text,
            border: colors.border,
            notification: colors.primary,
          },
          fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '700' },
            heavy: { fontFamily: 'System', fontWeight: '900' },
          },
        }}
      >
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: styles.tabBar,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarShowLabel: true,
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ focused, color }) => {
              const icons = {
                HomeTab: focused ? 'home' : 'home-outline',
                ProfileTab: focused ? 'person' : 'person-outline',
                ContactsTab: focused ? 'call' : 'call-outline',
                ResponderTab: focused ? 'shield-checkmark' : 'shield-checkmark-outline',
                SettingsTab: focused ? 'settings' : 'settings-outline',
              };
              return <TabBarIcon name={icons[route.name]} focused={focused} color={color} />;
            },
          })}
        >
          <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
          <Tab.Screen
            name="ProfileTab"
            component={ProfileScreen}
            options={{ title: 'Profile' }}
          />
          <Tab.Screen
            name="ContactsTab"
            component={ContactsScreen}
            options={{ title: 'Contacts' }}
          />
          <Tab.Screen
            name="ResponderTab"
            component={ResponderScreen}
            options={{ title: 'Responder' }}
          />
          <Tab.Screen
            name="SettingsTab"
            component={SettingsScreen}
            options={{ title: 'Settings' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#111111',
    borderTopColor: '#2A2A2A',
    borderTopWidth: 1,
    paddingTop: 6,
    paddingBottom: 4,
    height: 72,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.3,
    marginTop: 2,
  },
  tabIconWrap: {
    width: 36,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  tabIconWrapActive: {
    backgroundColor: 'rgba(255, 59, 48, 0.12)',
  },
});
