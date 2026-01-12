import React from "react";
import { View, Pressable } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { MessageCircle, Users } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";

export default function MainModal() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  return (
    <View style={{ padding: tokens.spacing.lg }}>
      <Pressable
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: tokens.spacing.sm,
        }}
      >
        <MessageCircle size={tokens.sizes.icon.md} color={colors.primary} />
        <Text
          style={{
            marginLeft: tokens.spacing.md,
            fontSize: tokens.typography.sizes.md,
            fontWeight: tokens.typography.weights.med,
          }}
        >
          New chat
        </Text>
      </Pressable>

      <Pressable
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: tokens.spacing.sm,
        }}
      >
        <Users size={tokens.sizes.icon.md} color={colors.primary} />
        <Text
          style={{
            marginLeft: tokens.spacing.md,
            fontSize: tokens.typography.sizes.md,
            fontWeight: tokens.typography.weights.med,
          }}
        >
          New group
        </Text>
      </Pressable>
    </View>
  );
}
