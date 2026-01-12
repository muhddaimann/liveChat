import React from "react";
import { View, Pressable, Animated } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Headset, Settings, LogOut, Home } from "lucide-react-native";
import { useDesign } from "../../contexts/designContext";
import { useTabs } from "../../contexts/tabContext";

type Props = {
  state: any;
  navigation: any;
};

export default function CustomTab({ state, navigation }: Props) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { animatedStyle, hidden } = useTabs();

  const navItems = [
    { key: "a", label: "Home", icon: Home },
    { key: "b", label: "Settings", icon: Settings },
  ];

  const currentRoute = state.routes[state.index]?.name;
  const showChatAction = currentRoute === "a";
  const actionSize = tokens.sizes.icon.xl * 1.9;

  return (
    <Animated.View
      pointerEvents={hidden ? "none" : "box-none"}
      style={[
        {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: tokens.spacing["3xl"],
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: tokens.spacing.md,
          gap: tokens.spacing.md,
        },
        animatedStyle,
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          backgroundColor: colors.surface,
          borderRadius: tokens.radii.pill,
          paddingHorizontal: tokens.spacing.lg,
          gap: tokens.spacing.md,
          elevation: 8,
          shadowColor: colors.shadow,
          shadowOpacity: 0.15,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: 6 },
        }}
      >
        {navItems.map((item) => {
          const routeIndex = state.routes.findIndex(
            (r: any) => r.name === item.key
          );
          const focused = state.index === routeIndex;
          const Icon = item.icon;

          return (
            <Pressable
              key={item.key}
              onPress={() => {
                if (!focused) {
                  navigation.navigate(item.key);
                }
              }}
              style={{
                minWidth: tokens.sizes.touch.minHeight,
                paddingHorizontal: tokens.spacing.md,
                paddingVertical: tokens.spacing.sm,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: tokens.radii.lg,
              }}
              android_ripple={{
                color: colors.surfaceVariant,
                borderless: true,
              }}
            >
              <Icon
                size={26}
                color={focused ? colors.primary : colors.onSurfaceVariant}
              />
              <Text
                style={{
                  marginTop: 4,
                  fontSize: tokens.typography.sizes.xs,
                  fontWeight: focused
                    ? tokens.typography.weights.semibold
                    : tokens.typography.weights.med,
                  color: focused ? colors.primary : colors.onSurfaceVariant,
                }}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View
        style={{
          width: actionSize,
          height: actionSize,
          borderRadius: actionSize / 2,
          backgroundColor: showChatAction ? colors.primary : colors.error,
          elevation: 10,
          shadowColor: colors.shadow,
          shadowOpacity: 0.18,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 8 },
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Pressable
          onPress={() =>
            showChatAction
              ? navigation.navigate("a", { screen: "live" })
              : console.log("sign out")
          }
          style={{
            width: actionSize,
            height: actionSize,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: actionSize / 2,
          }}
          android_ripple={{
            color: showChatAction ? colors.onPrimary : colors.onError,
            borderless: true,
          }}
        >
          {showChatAction ? (
            <Headset size={28} color={colors.onPrimary} />
          ) : (
            <LogOut size={28} color={colors.onError} />
          )}
        </Pressable>
      </View>
    </Animated.View>
  );
}
