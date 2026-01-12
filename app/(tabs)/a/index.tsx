import React from "react";
import { View } from "react-native";
import { useTheme, Text, FAB, Divider } from "react-native-paper";
import { MessageCirclePlus } from "lucide-react-native";
import { useDesign } from "../../../contexts/designContext";

export default function Home() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          paddingHorizontal: tokens.spacing.md,
          paddingVertical: tokens.spacing.sm,
          backgroundColor: colors.primary,
        }}
      >
        <Text
          style={{
            color: colors.onPrimary,
            fontSize: tokens.typography.sizes.lg,
            fontWeight: tokens.typography.weights.semibold,
          }}
        >
          WhatsApp
        </Text>
      </View>

      <Divider />

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: tokens.spacing.lg,
        }}
      >
        <MessageCirclePlus size={tokens.sizes.icon.xl} color={colors.primary} />
        <Text
          style={{
            marginTop: tokens.spacing.md,
            fontSize: tokens.typography.sizes.md,
            fontWeight: tokens.typography.weights.semibold,
            color: colors.onBackground,
          }}
        >
          No chats yet
        </Text>
        <Text
          style={{
            marginTop: tokens.spacing.xs,
            fontSize: tokens.typography.sizes.sm,
            color: colors.onSurfaceVariant,
            textAlign: "center",
            opacity: tokens.typography.opacities.muted,
          }}
        >
          Tap the + button to start a new chat
        </Text>
      </View>

      <FAB
        icon="plus"
        color={colors.onPrimary}
        style={{
          position: "absolute",
          right: tokens.spacing.md,
          bottom: tokens.spacing.md,
          backgroundColor: colors.primary,
          borderRadius: tokens.radii.full,
        }}
        onPress={() => {}}
      />
    </View>
  );
}
