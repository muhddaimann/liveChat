import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { Button, useTheme } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";

type ScrollToBottomButtonProps = {
  onPress: () => void;
  visible: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function ScrollToBottomButton({
  onPress,
  visible,
  style,
}: ScrollToBottomButtonProps) {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  if (!visible) {
    return null;
  }

  return (
    <View
      style={[
        {
          position: "absolute",
          bottom: tokens.spacing.md,
          right: tokens.spacing.md,
          zIndex: 100,
        },
        style,
      ]}
    >
      <Button
        icon="arrow-down"
        mode="contained"
        onPress={onPress}
        style={{
          borderRadius: tokens.radii.full,
          backgroundColor: colors.primaryContainer,
        }}
        labelStyle={{ color: colors.onPrimaryContainer }}
        contentStyle={{ paddingHorizontal: tokens.spacing.xs }}
      >
        Scroll to Bottom
      </Button>
    </View>
  );
}
