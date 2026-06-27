import api from "../../services/api";
import { setToken } from "../../utils/auth";
import { Alert } from "react-native";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

export default function StudentLoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = async () => {
  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    await setToken(response.data.token);

    Alert.alert("Success", "Login Successful!");

    // 🔥 REDIRECT HERE
  navigation.reset({
  index: 0,
  routes: [{ name: "StudentDrawer" }],
});

  } catch (error) {
    console.log(error);

    Alert.alert(
      "Error",
      error.response?.data?.message || error.message
    );
  }
};
  return (
    <SafeAreaView style={styles.container}>

      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.heading}>Welcome Back 👋</Text>

      <Text style={styles.subHeading}>
        Sign in to continue learning
      </Text>

      <TextInput
        placeholder="Email Address"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.forgotBtn}>
        <Text style={styles.forgotText}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={()=>{navigation.navigate("StudentDrawer");}}
      >
        <Text style={styles.loginText}>
          Login
        </Text>
      </TouchableOpacity>

     <View style={styles.footer}>
        <Text style={{ color: "#6B7280" }}>
          Don't have an account?
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
  <Text style={styles.register}>
    Register
  </Text>
</TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logo: {
    width: 110,
    height: 110,
    alignSelf: "center",
    marginBottom: 15,
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
  },

  subHeading: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 5,
    marginBottom: 35,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 18,
    height: 56,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 15,
  },

  forgotBtn: {
    alignSelf: "flex-end",
    marginBottom: 25,
  },

  forgotText: {
    color: "#2563EB",
    fontWeight: "600",
  },

  loginButton: {
    backgroundColor: "#0E5A43",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  loginText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  register: {
    color: "#2563EB",
    fontWeight: "700",
  },

});