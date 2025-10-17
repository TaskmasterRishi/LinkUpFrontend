import { StyleSheet, View } from "react-native";
import React from "react";
import ScreenWraper from "@/components/ScreenWraper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import Animated, { FadeIn } from "react-native-reanimated";
import Button from "@/components/ui/Button";
import { router } from "expo-router";

const Welcome = () => {
  return (
    <ScreenWraper showPattern={true} bgOpacity={0.3}>
      <View style={styles.mainContent}>
        <View style={{ alignItems: "center" }}>
          <Typo size={42} fontWeight="900" color={colors.purpleLight}>
            LinkUp
          </Typo>
        </View>

        <View style={{ alignItems: "center" }}>
          <Animated.Image
            entering={FadeIn.duration(750).springify()}
            source={require("@/assets/images/welcome.png")}
            resizeMode="contain"
            style={styles.welcomeImage}
          />
        </View>

        <View style={{ alignItems: "center" }}>
          <Typo size={28} fontWeight="700" color={colors.neutral100}>
            Stay Connected
          </Typo>
          <Typo size={16} fontWeight="500" color={colors.neutral400}>
            with your friends and family.
          </Typo>
        </View>

        <View>
          <Button style={{ backgroundColor: colors.white }} onPress={() => router.push('/(auth)/Register')}>
            <Typo>Get Started</Typo>
          </Button>
        </View>
      </View>
    </ScreenWraper>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    justifyContent: "space-evenly",
    paddingVertical: spacingY._10,
    paddingHorizontal: spacingX._20,
  },
  background: {
    flex: 1,
    backgroundColor: colors.neutral900,
  },
  welcomeImage: {
    height: verticalScale(400),
    aspectRatio: 1,
  },
});
