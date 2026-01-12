import React from "react";
import { View, Pressable } from "react-native";
import { useTheme, Divider, Text, Avatar } from "react-native-paper";
import { ChevronRight } from "lucide-react-native";
import { useDesign } from "../../../contexts/designContext";

export default function Settings() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const Item = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <Pressable
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: tokens.spacing.sm,
        paddingHorizontal: tokens.spacing.md,
        backgroundColor: colors.background,
        minHeight: tokens.sizes.touch.minHeight,
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: tokens.typography.sizes.md,
            fontWeight: tokens.typography.weights.med,
            color: colors.onBackground,
          }}
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            style={{
              marginTop: tokens.spacing.xxs,
              fontSize: tokens.typography.sizes.sm,
              color: colors.onSurfaceVariant,
              opacity: tokens.typography.opacities.muted,
            }}
          >
            {subtitle}
          </Text>
        )}
      </View>
      <ChevronRight
        size={tokens.sizes.icon.md}
        color={colors.onSurfaceVariant}
      />
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: tokens.spacing.md,
        }}
      >
        <Avatar.Text
          size={tokens.sizes.icon.xl * 2}
          label="MD"
          style={{ backgroundColor: colors.primary }}
        />
        <View style={{ marginLeft: tokens.spacing.md }}>
          <Text
            style={{
              fontSize: tokens.typography.sizes.lg,
              fontWeight: tokens.typography.weights.semibold,
            }}
          >
            Muhd Daiman
          </Text>
          <Text
            style={{
              marginTop: tokens.spacing.xxs,
              fontSize: tokens.typography.sizes.sm,
              color: colors.onSurfaceVariant,
              opacity: tokens.typography.opacities.muted,
            }}
          >
            Hey there! I am using WhatsApp
          </Text>
        </View>
      </View>

      <Divider />

      <Item title="Account" subtitle="Privacy, security, change number" />
      <Divider />
      <Item title="Chats" subtitle="Theme, wallpapers, chat history" />
      <Divider />
      <Item title="Notifications" subtitle="Message, group & call tones" />
      <Divider />
      <Item title="Storage and data" subtitle="Network usage, auto-download" />
      <Divider />
      <Item title="Help" subtitle="Help centre, contact us, privacy policy" />
      <Divider />
      <Item title="Invite a friend" />
    </View>
  );
}
