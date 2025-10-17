import {
  Dimensions,
  ImageBackground,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { ScreenWrapperProps } from "@/types";
import { colors, spacingX } from "@/constants/theme";

const { height } = Dimensions.get("window");

const ScreenWraper = ({
  style,
  children,
  showPattern = false,
  isModal = false,
  bgOpacity = 1,
}: ScreenWrapperProps) => {
  let paddingTop = Platform.OS === "ios" ? height * 0.06 : 40;
  let paddingBottom = 0;

  if (isModal) {
    let paddingTop = Platform.OS === "ios" ? height * 0.02 : 45;
    let paddingBottom = height * 0.02;
  }
  return (
    <ImageBackground
      source={require("@/assets/images/bgPattern.png")}
      style={{
        flex: 1,
        backgroundColor: isModal ? colors.white : colors.neutral900,
      }}
      imageStyle={{
        opacity: showPattern ? bgOpacity : 0,
      }}
    >
      <View
        style={[
          {
            paddingTop,
            paddingBottom,
            flex: 1,
          },
          style,
        ]}
      >
        <StatusBar barStyle="light-content" backgroundColor={'transparent'} />
        {children}
      </View> 
    </ImageBackground>
  );
};

export default ScreenWraper;

const styles = StyleSheet.create({});
