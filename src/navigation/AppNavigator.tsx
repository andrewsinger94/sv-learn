import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

import { HomeScreen } from '../screens/HomeScreen';
import { CurriculumScreen } from '../screens/CurriculumScreen';
import { LessonDetailScreen } from '../screens/LessonDetailScreen';
import { PracticeScreen } from '../screens/PracticeScreen';
import { ReferenceScreen } from '../screens/ReferenceScreen';
import { BookmarksScreen } from '../screens/BookmarksScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs: React.FC = () => {
  const insets = useSafeAreaInsets();
  const bottomPadding = insets.bottom > 0 ? Math.max(insets.bottom - 6, 8) : 8;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
        },
        headerTitleStyle: {
          fontWeight: '800',
          color: colors.textPrimary,
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 50 + bottomPadding,
          paddingBottom: bottomPadding,
          paddingTop: 6,
          paddingHorizontal: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: 2,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any = 'book';
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Curriculum') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Practice') iconName = focused ? 'barbell' : 'barbell-outline';
          else if (route.name === 'Reference') iconName = focused ? 'code-slash' : 'code-slash-outline';
          else if (route.name === 'Saved') iconName = focused ? 'bookmark' : 'bookmark-outline';

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home', tabBarLabel: 'Home' }} />
      <Tab.Screen name="Curriculum" component={CurriculumScreen} options={{ title: 'Syllabus', tabBarLabel: 'Syllabus' }} />
      <Tab.Screen name="Practice" component={PracticeScreen} options={{ title: 'Practice', tabBarLabel: 'Practice' }} />
      <Tab.Screen name="Reference" component={ReferenceScreen} options={{ title: 'Reference', tabBarLabel: 'Reference' }} />
      <Tab.Screen name="Saved" component={BookmarksScreen} options={{ title: 'Saved', tabBarLabel: 'Saved' }} />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '800',
          color: colors.textPrimary,
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LessonDetail"
        component={LessonDetailScreen}
        options={{
          title: 'Lesson',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
};
