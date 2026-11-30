import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AboutScreen from '../screens/AboutScreen';

const Stack = createStackNavigator();

// Clickable header title component
const ClickableHeader = ({ title, navigation }) => (
  <TouchableOpacity
    onPress={() => navigation.openDrawer()}
    style={styles.headerTouchArea}
  >
    <Text style={styles.headerText}>{title}</Text>
  </TouchableOpacity>
);

export function MainStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerTitle: () => (
            <ClickableHeader title="Home" navigation={navigation} />
          ),
        })}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

export function AboutStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={({ navigation }) => ({
          headerTitle: () => (
            <ClickableHeader title="About" navigation={navigation} />
          ),
        })}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerTouchArea: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    paddingRight: 200, // Expands the clickable hit-box across the top bar
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
