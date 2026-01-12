import React from "react";
import { View, Pressable, ScrollView } from "react-native";
import { TextInput, useTheme, Text } from "react-native-paper";
import { Send, Wifi, CreditCard, Smartphone } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";

type Suggestion = {
  id: string;
  label: string;
  icon: any;
};

type Props = {
  value: string;
  onChange: (text: string) => void;
  onSend: () => void;
  onSuggestionPress?: (text: string) => void;
  disabled?: boolean;
};

const SUGGESTIONS: Suggestion[] = [
  { id: "billing", label: "Billing issue", icon: CreditCard },
  { id: "network", label: "No signal", icon: Wifi },
  { id: "plan", label: "Plan & add-ons", icon: Smartphone },
];

export default function ChatComposer({
  value,
  onChange,
  onSend,
  onSuggestionPress,
  disabled,
}: Props) {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <View
      style={{
        borderTopWidth: 1,
        borderTopColor: colors.outlineVariant,
        backgroundColor: colors.surface,
        paddingBottom: tokens.spacing.xl,
      }}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: tokens.spacing.sm,
          paddingTop: tokens.spacing.sm,
          gap: tokens.spacing.xs,
        }}
      >
        {SUGGESTIONS.map((s) => {
          const Icon = s.icon;
          return (
            <Pressable
              key={s.id}
              onPress={() =>
                onSuggestionPress?.(`I need help with ${s.label.toLowerCase()}`)
              }
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: tokens.spacing.md,
                paddingVertical: tokens.spacing.xs,
                borderRadius: tokens.radii.pill,
                backgroundColor: colors.surfaceVariant,
              }}
              android_ripple={{ color: colors.onSurfaceVariant }}
            >
              <Icon size={16} color={colors.primary} />
              <Text
                style={{
                  marginLeft: tokens.spacing.xs,
                  fontSize: tokens.typography.sizes.xs,
                  color: colors.onSurfaceVariant,
                }}
              >
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          paddingHorizontal: tokens.spacing.sm,
          gap: tokens.spacing.sm,
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Type your message…"
          mode="flat"
          editable={!disabled}
          style={{
            flex: 1,
            backgroundColor: colors.surface,
            fontSize: tokens.typography.sizes.sm,
          }}
        />

        <Pressable
          onPress={onSend}
          disabled={!canSend}
          style={{
            width: tokens.sizes.icon.xl * 1.6,
            height: tokens.sizes.icon.xl * 1.6,
            borderRadius: tokens.radii.full,
            backgroundColor: canSend
              ? colors.primary
              : colors.surfaceVariant,
            alignItems: "center",
            justifyContent: "center",
          }}
          android_ripple={{
            color: colors.onPrimary,
            borderless: true,
          }}
        >
          <Send
            size={22}
            color={canSend ? colors.onPrimary : colors.onSurfaceVariant}
          />
        </Pressable>
      </View>
    </View>
  );
}
