import { colors } from "@/constants/theme";
import React, { useEffect } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { BounceInDown } from "react-native-reanimated";
import { useRouter } from "expo-router";

const SplashScreen = () => {
  
    const router = useRouter();
    useEffect(() => {
        setTimeout(() => {
            router.replace("/(auth)/Welcome");
        }, 1500);
    }, []);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.neutral900} />
      <Animated.Image
        source={require("@/assets/images/splashImage.png")}
        entering={BounceInDown.duration(700)}
        style={styles.logo}
        resizeMode="contain"
      />
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.neutral900,
  },
  logo: {
    width: 200,
    height: 200,
  },
});
