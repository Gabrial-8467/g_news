import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar, Image } from "react-native";
import { BookmarkProvider } from "./src/context/bookmarkContext";
import { Provider as PaperProvider, useTheme } from 'react-native-paper';
import theme from './src/theme/theme';
import icons from "./src/assets/icons";
import { useState } from "react";

// Screens
import Home from "./src/Screens/homeScreen";
import Settings from "./src/Screens/settingScreen";
import BookmarkScreen from "./src/Screens/BookmarkScreen";
import ArticleScreen from "./src/Screens/articleScreen";

import { MD3LightTheme, MD3DarkTheme } from "react-native-paper";

const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    background: "#FFFFFF",
    primary: "#D32F2F",
    surface: "#FFFFFF",
    text: "#000000",
    secondary: "#F44336",
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    background: "#121212",
    primary: "#EF5350",
    surface: "#1E1E1E",
    text: "#FFFFFF",
    secondary: "#FF5252",
  },
};


// Create Navigators
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


// 🧭 Bottom Tabs (Main)
const TabNavigator = () => {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          height: 70,
          borderRadius: 20,
          paddingBottom: 8,
          backgroundColor: colors.surface,
          elevation: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 3,
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={Home}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={{ uri: focused ? icons.homeActive : icons.home }}
              style={{ width: size ?? 24, height: size ?? 24 }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Bookmarks" 
        component={BookmarkScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={{ uri: focused ? icons.bookmarkActive : icons.bookmark }}
              style={{ width: size ?? 24, height: size ?? 24 }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Prefrences" 
        component={Settings}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={{ uri: focused ? icons.profileActive : icons.profile }}
              style={{ width: size ?? 24, height: size ?? 24 }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};


// 🚀 Main App Stack (Tabs + Article Screen)
const App = () => {
const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <PaperProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <BookmarkProvider>
        <NavigationContainer>
          <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
          <Stack.Navigator>
            {/* Tabs inside stack */}
            <Stack.Screen
              name="MainTabs"
              component={TabNavigator}
              options={{ headerShown: false }}
            />
            {/* Article Screen on top of tabs */}
            <Stack.Screen
              name="Article"
              component={ArticleScreen}
              options={{ title: "Article Details" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </BookmarkProvider>
    </PaperProvider>
  );
};

export default App;
