import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { useRef, useState } from "react";
import ScreenWraper from "@/components/ScreenWraper";
import Typo from "@/components/Typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import BackButton from "@/components/ui/BackButton";
import Input from "@/components/ui/Input";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import Button from "@/components/ui/Button";

const Register = () => {
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const confirmPasswordRef = useRef("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    const name = (nameRef.current || "").trim();
    const email = (emailRef.current || "").trim().toLowerCase();
    const password = passwordRef.current || "";
    const confirmPassword = confirmPasswordRef.current || "";

    // Basic validations
    if (!name) {
      Alert.alert("Name required", "Please enter your name.");
      return;
    }
    if (name.length < 2) {
      Alert.alert("Invalid name", "Name should be at least 2 characters long.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      Alert.alert("Email required", "Please enter your email address.");
      return;
    }
    if (!emailRegex.test(email)) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (!password) {
      Alert.alert("Password required", "Please enter your password.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Weak password", "Password must be at least 6 characters long.");
      return;
    }

    if (!confirmPassword) {
      Alert.alert("Confirm password", "Please re-enter your password.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match", "Make sure both passwords are the same.");
      return;
    }


  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : "height"}
    >
      <ScreenWraper showPattern={true} bgOpacity={0.3}>
        <View style={styles.container}>
          <View style={styles.header}>
            <BackButton iconSize={28} />
            <Typo style={{}} size={12} color={colors.white}>
              Need Some Help?
            </Typo>
          </View>

          <View style={styles.content}>
            <ScrollView
              contentContainerStyle={styles.form}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ gap: spacingY._10, marginBottom: spacingY._15 }}>
                <Typo size={28} fontWeight={600}>
                  Getting Started
                </Typo>
                <Typo color={colors.neutral600}>
                  Create an account to continue.
                </Typo>
              </View>

              <Input
                placeholder="Enter your name"
                onChangeText={(value: string) => (nameRef.current = value)}
                icon={
                  <FontAwesome
                    name="user"
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  />
                }
              />

              <Input
                placeholder="Enter your email"
                onChangeText={(value: string) => (emailRef.current = value)}
                icon={
                  <FontAwesome
                    name="at"
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  />
                }
              />

              <Input
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                onChangeText={(value: string) => (passwordRef.current = value)}
                icon={
                  <FontAwesome
                    name={!showPassword ? "lock" : "unlock-alt"}
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  />
                }
                rightIcon={
                  <FontAwesome
                    name={showPassword ? "eye-slash" : "eye"}
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  />
                }
                onRightIconPress={() => setShowPassword(prev => !prev)}
              />
              <Input
                placeholder="Confirm your password"
                secureTextEntry={!showConfirmPassword}
                onChangeText={(value: string) => (confirmPasswordRef.current = value)}
                icon={
                  <FontAwesome
                    name={!showPassword ? "lock" : "unlock-alt"}
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  />
                }
                rightIcon={
                  <FontAwesome
                    name={showConfirmPassword ? "eye-slash" : "eye"}
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  />
                }
                onRightIconPress={() => setShowConfirmPassword(prev => !prev)}
              />
              <View style={{ marginTop: spacingY._25, gap: spacingY._15 }}>
                <Button loading={isLoading} onPress={handleSubmit} style={{ backgroundColor: colors.purple }}>
                  <Typo fontWeight={"bold"} color={colors.black} size={18} >
                    Sign Up
                  </Typo>
                </Button>

                <View style={styles.footer}>
                  <Typo size={14}>Already have an account?</Typo>
                  <Pressable onPress={() => router.replace("/(auth)/Login")}>
                    <Typo size={14} fontWeight={800} color={colors.purple}>Log in</Typo>
                  </Pressable>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </ScreenWraper>
    </KeyboardAvoidingView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    paddingHorizontal: spacingY._20,
    paddingTop: spacingX._15,
    paddingBottom: spacingY._25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._20,
  },
  form: {
    gap: spacingY._15,
    marginTop: spacingY._20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});
