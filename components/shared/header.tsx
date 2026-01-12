import React from "react";
import { View, Pressable } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { ChevronLeft } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";
import { useRouter } from "expo-router";

type HeaderProps = {
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
};

export default function Header({
  title,
  subtitle,
  rightSlot = null,
}: HeaderProps) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const router = useRouter();
  const iconSize = tokens.sizes.icon.lg;
  const hitSize = iconSize + tokens.spacing.md;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: tokens.spacing.md,
        paddingVertical: tokens.spacing.sm,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.outlineVariant,
      }}
    >
      <Pressable
        style={{
          width: hitSize,
          height: hitSize,
          borderRadius: tokens.radii.full,
          backgroundColor: colors.primaryContainer,
          justifyContent: "center",
          alignItems: "center",
          marginRight: tokens.spacing.sm,
        }}
        android_ripple={{ color: colors.onPrimaryContainer, borderless: true }}
        onPress={() => router.back()}
      >
        <ChevronLeft size={iconSize} color={colors.primary} />
      </Pressable>

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: tokens.typography.sizes.md,
            fontWeight: tokens.typography.weights.semibold,
            color: colors.onSurface,
            letterSpacing: 0.2,
          }}
          numberOfLines={1}
        >
          {title}
        </Text>

        {subtitle && (
          <Text
            style={{
              marginTop: 2,
              fontSize: tokens.typography.sizes.sm,
              color: colors.onSurfaceVariant,
            }}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {rightSlot && (
        <View
          style={{
            marginLeft: tokens.spacing.sm,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {rightSlot}
        </View>
      )}
    </View>
  );
}
