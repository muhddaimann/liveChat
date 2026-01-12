import React from "react";
import { View, Pressable, Image } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Bell, MessageCircle } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";
import { useRouter } from "expo-router";

const randomPhone = () => {
  const start = Math.floor(Math.random() * 9000000) + 1000000;
  return `01${Math.floor(Math.random() * 10)}-${start}`;
};

export default function Header({ title }: { title: string }) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const router = useRouter();

  const iconSize = tokens.sizes.icon.lg;
  const hitSize = iconSize + tokens.spacing.lg;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: tokens.spacing.md,
        paddingBottom: tokens.spacing.sm,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.outlineVariant,
      }}
    >
      <Image
        source={require("../../assets/images/umo.png")}
        style={{
          width: tokens.sizes.icon.lg * 2.8,
          height: tokens.sizes.icon.lg * 2.8,
          resizeMode: "contain",
          marginRight: tokens.spacing.sm,
        }}
      />

      <View style={{ flex: 1 }}>
        <Text
          style={{
            color: colors.primary,
            fontSize: tokens.typography.sizes.md,
            fontWeight: tokens.typography.weights.semibold,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            marginTop: 2,
            fontSize: tokens.typography.sizes.sm,
            color: colors.onSurfaceVariant,
          }}
        >
          {randomPhone()}
        </Text>
      </View>

      <Pressable
        style={{
          width: hitSize,
          height: hitSize,
          borderRadius: tokens.radii.full,
          backgroundColor: colors.primaryContainer,
          justifyContent: "center",
          alignItems: "center",
          marginLeft: tokens.spacing.xs,
        }}
        android_ripple={{ color: colors.onPrimaryContainer, borderless: true }}
        onPress={() => {}}
      >
        <Bell size={iconSize} color={colors.primary} />
      </Pressable>

      <Pressable
        style={{
          width: hitSize,
          height: hitSize,
          borderRadius: tokens.radii.full,
          backgroundColor: colors.primaryContainer,
          justifyContent: "center",
          alignItems: "center",
          marginLeft: tokens.spacing.xs,
        }}
        android_ripple={{ color: colors.onPrimaryContainer, borderless: true }}
        onPress={() => router.push("/a/support")}
      >
        <MessageCircle size={iconSize} color={colors.primary} />
      </Pressable>
    </View>
  );
}
