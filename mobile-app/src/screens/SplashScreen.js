import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          Rahman Foundation
        </Text>

        <Text style={styles.subtitle}>
          LEARNING
        </Text>
      </View>

      <Image
        source={require("../assets/mosque-bg.jpg")}
        style={styles.mosque}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 100,
  },

  logo: {
    width: 170,
    height: 170,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
  },

  subtitle: {
    fontSize: 38,
    fontWeight: "900",
    color: "#000",
    marginTop: 5,
  },

  mosque: {
    position: "absolute",
    bottom: 0,
    width: "120%",
    height: 220,
    opacity: 0.18,
  },
});