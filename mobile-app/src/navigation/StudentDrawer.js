import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from "@react-navigation/drawer";

import StudentDashboard from "../screens/student/create_account/StudentDashboard";
import CoursesScreen from "../screens/student/create_account/CoursesScreen";
import ProfileScreen from "../screens/student/create_account/ProfileScreen";
import SettingsScreen from "../screens/student/create_account/SettingsScreen";

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const { state, navigation } = props;

  const screens = [
    { name: "Dashboard", label: "Dashboard" },
    { name: "Courses", label: "Courses" },
    { name: "Profile", label: "Profile" },
    { name: "Settings", label: "Settings" },
  ];

  return (
    <View style={styles.container}>
      <DrawerContentScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Menu</Text>

        {screens.map((item, index) => {
          const isFocused = state.index === index;

          return (
            <TouchableOpacity
              key={item.name}
              onPress={() => navigation.navigate(item.name)}
              style={[
                styles.item,
                isFocused && styles.activeItem,
              ]}
            >
              <Text
                style={[
                  styles.itemText,
                  isFocused && styles.activeText,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </DrawerContentScrollView>
    </View>
  );
}

export default function StudentDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
  headerShown: true,
  headerTintColor: "#0E5A43",
}}
    >
      <Drawer.Screen name="Dashboard" component={StudentDashboard} />
      <Drawer.Screen name="Courses" component={CoursesScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  scroll: {
    paddingTop: 50, // 👈 pushes menu slightly down
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 20,
    marginBottom: 20,
    color: "#0E5A43",
  },

  item: {
    marginHorizontal: 15,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "transparent",
    marginBottom: 8,
  },

  activeItem: {
    backgroundColor: "#DFF5E1", // light green only selected
    borderColor: "#0E5A43",     // dark green border
    borderWidth: 1.5,
  },

  itemText: {
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
  },

  activeText: {
    color: "#0E5A43",
    fontWeight: "700",
  },
});