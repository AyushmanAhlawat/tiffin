import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

const tabs = [
  { name: 'home', title: 'Home', icon: 'home' },
  { name: 'search', title: 'Search', icon: 'search' },
  { name: 'orders', title: 'Orders', icon: 'bag-handle' },
  { name: 'favorites', title: 'Favorites', icon: 'heart' },
  { name: 'profile', title: 'Profile', icon: 'person' },
];

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: [styles.bar, { height: sizes.tabBar + insets.bottom, paddingBottom: insets.bottom + spacing.tiny }],
        tabBarLabelStyle: styles.label,
        sceneStyle: styles.scene,
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? tab.icon : `${tab.icon}-outline`} size={sizes.icon} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.card,
    borderTopWidth: 0,
    borderTopLeftRadius: radius.large,
    borderTopRightRadius: radius.large,
    paddingTop: spacing.tiny,
    ...shadow,
  },
  label: { fontSize: fontSize.small, fontFamily: fonts.medium },
  scene: { backgroundColor: colors.background },
});
