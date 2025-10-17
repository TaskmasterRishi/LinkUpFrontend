import { StyleSheet, Text, TouchableOpacity, View, Platform } from "react-native";
import React from "react";
import { ButtonProps } from "@/types";
import { colors, radius } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import Loading from "./Loading";

const Button = ({
  style,
  onPress,
  children,
  loading = false,
  disabled = false,
  textStyle,
}: ButtonProps & { textStyle?: any, disabled?: boolean }) => {
  const renderContent = () => {
    if (loading) {
      return <Loading size="large" color={colors.purpleMedium} style={{ backgroundColor: 'transparent' }} />;
    }
    if (typeof children === "string" || typeof children === "number") {
      return (
        <Text
          style={[
            styles.text,
            textStyle,
            disabled && { color: colors.neutral400 },
          ]}
        >
          {children}
        </Text>
      );
    }
    return children;
  };

  const getButtonStyle = () => {
    if (loading) {
      // ensure transparent overrides any incoming backgroundColor
      return [
        styles.button,
        style,
        { backgroundColor: 'transparent' },
      ];
    }
    return [
      styles.button,
      disabled && styles.disabled,
      style,
    ];
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={getButtonStyle()}
      activeOpacity={0.82}
      disabled={disabled || loading}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.purpleMedium,
    borderRadius: radius.full,
    borderCurve: "continuous",
    height: verticalScale(50),
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    flexDirection: "row",
    gap: 8,
  },

  disabled: {
    backgroundColor: colors.neutral400,
  },
  text: {
    color: colors.black,
    fontSize: 18,
    fontWeight: Platform.OS === "ios" ? "600" : "bold",
    letterSpacing: 0.2,
  },
});
