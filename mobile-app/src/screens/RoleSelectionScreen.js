import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";

export default function RoleSelectionScreen({navigation}) {

const handleRoleSelect = (role) => {
  if (role === "student") {
    navigation.navigate("StudentLogin");
  }

  if (role === "teacher") {
    navigation.navigate("TeacherLogin");
  }

  if (role === "admin") {
    navigation.navigate("AdminLogin");
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.heading}>Welcome</Text>
      <Text style={styles.subHeading}>
        Select your role to continue
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleRoleSelect("student")}
      >
        <Text style={styles.icon}>🎓</Text>
        <View>
          <Text style={styles.cardTitle}>Student</Text>
          <Text style={styles.cardSubtitle}>
            Learn courses and track progress
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleRoleSelect("teacher")}
      >
        <Text style={styles.icon}>👨‍🏫</Text>
        <View>
          <Text style={styles.cardTitle}>Teacher</Text>
          <Text style={styles.cardSubtitle}>
            Manage classes and students
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleRoleSelect("admin")}
      >
        <Text style={styles.icon}>⚙️</Text>
        <View>
          <Text style={styles.cardTitle}>Super Admin</Text>
          <Text style={styles.cardSubtitle}>
            Platform management and controls
          </Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Rahman Foundation Learning
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 100,
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 15,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },

  subHeading: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 5,
    marginBottom: 35,
  },

  card: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  icon: {
    fontSize: 34,
    marginRight: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  cardSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 3,
  },

  footer: {
    position: "absolute",
    bottom: 25,
    color: "#9CA3AF",
    fontSize: 13,
  },
});

// // StudentLoginScreen.js
// ├── StudentRegisterScreen.js
// └── StudentDashboard.js

// teacher/
// ├── TeacherLoginScreen.js
// ├── TeacherRegisterScreen.js
// └── TeacherDashboard.js

// admin/
// ├── AdminLoginScreen.js
// └── AdminDashboard.js