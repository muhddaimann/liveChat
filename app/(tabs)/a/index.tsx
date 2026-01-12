import React from "react";
import { View, ScrollView } from "react-native";
import {
  useTheme,
  Text,
  Card,
  Chip,
  ProgressBar,
  Button,
} from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import Header from "../../../components/a/header";
import { useHome } from "../../../hooks/useHome";
import { useScrollTabs } from "../../../hooks/useGesture";
import ScrollTop from "../../../components/shared/scrollTop";

export default function Home() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { plan, billing, usage, activeServices, featuredServices } = useHome();
  const { onScroll, showScrollTop, scrollToTop, scrollRef } = useScrollTabs();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        ref={scrollRef}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingBottom: tokens.spacing["3xl"] * 8,
        }}
      >
        {/* Header — full width, no horizontal padding */}
        <Header title="UMobile" />

        {/* Padded content wrapper */}
        <View style={{ paddingHorizontal: tokens.spacing.md }}>
          {/* Plan card */}
          <Card
            style={{
              marginVertical: tokens.spacing.md,
              borderRadius: tokens.radii.lg,
              backgroundColor: colors.surface,
            }}
          >
            <Card.Content>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <View>
                  <Text
                    style={{
                      fontSize: tokens.typography.sizes.md,
                      fontWeight: tokens.typography.weights.semibold,
                      color: colors.onSurface,
                    }}
                  >
                    {plan.name}
                  </Text>
                  <Text
                    style={{
                      marginTop: 2,
                      fontSize: tokens.typography.sizes.sm,
                      color: colors.onSurfaceVariant,
                    }}
                  >
                    RM {plan.price} / {plan.cycle}
                  </Text>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text
                    style={{
                      fontSize: tokens.typography.sizes.xl,
                      fontWeight: tokens.typography.weights.bold,
                      color: colors.primary,
                    }}
                  >
                    RM {billing.amountDue}
                  </Text>
                  <Text
                    style={{
                      fontSize: tokens.typography.sizes.xs,
                      color: colors.onSurfaceVariant,
                    }}
                  >
                    Due {billing.dueDate}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Usage */}
          <Text
            style={{
              marginBottom: tokens.spacing.xs,
              fontSize: tokens.typography.sizes.sm,
              fontWeight: tokens.typography.weights.semibold,
              color: colors.onSurface,
            }}
          >
            Usage
          </Text>

          {usage.map((u) => (
            <Card
              key={u.label}
              style={{
                marginBottom: tokens.spacing.sm,
                borderRadius: tokens.radii.md,
                backgroundColor: colors.surfaceVariant,
              }}
            >
              <Card.Content>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontSize: tokens.typography.sizes.sm,
                      color: colors.onSurface,
                    }}
                  >
                    {u.label}
                  </Text>
                  <Text
                    style={{
                      fontSize: tokens.typography.sizes.sm,
                      color: colors.onSurfaceVariant,
                    }}
                  >
                    {u.used}/{u.total} {u.unit}
                  </Text>
                </View>

                <ProgressBar
                  progress={u.used / u.total}
                  color={colors.primary}
                  style={{
                    marginTop: tokens.spacing.xs,
                    height: 6,
                    borderRadius: tokens.radii.pill,
                    backgroundColor: colors.surface,
                  }}
                />
              </Card.Content>
            </Card>
          ))}

          {/* Active services */}
          <Text
            style={{
              marginVertical: tokens.spacing.xs,
              fontSize: tokens.typography.sizes.sm,
              fontWeight: tokens.typography.weights.semibold,
              color: colors.onSurface,
            }}
          >
            Active services
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {activeServices.map((s) => (
              <Chip
                key={s.id}
                style={{
                  marginRight: tokens.spacing.xs,
                  marginBottom: tokens.spacing.xs,
                  backgroundColor: colors.surfaceVariant,
                }}
                textStyle={{
                  fontSize: tokens.typography.sizes.xs,
                  color: colors.onSurfaceVariant,
                }}
              >
                {s.name}
              </Chip>
            ))}
          </View>

          {/* Recommended */}
          <Text
            style={{
              marginVertical: tokens.spacing.xs,
              fontSize: tokens.typography.sizes.sm,
              fontWeight: tokens.typography.weights.semibold,
              color: colors.onSurface,
            }}
          >
            Recommended
          </Text>

          {featuredServices.map((s) => (
            <Card
              key={s.id}
              style={{
                marginBottom: tokens.spacing.sm,
                borderRadius: tokens.radii.md,
                backgroundColor: colors.surface,
              }}
            >
              <Card.Content>
                <Text
                  style={{
                    fontSize: tokens.typography.sizes.sm,
                    fontWeight: tokens.typography.weights.semibold,
                    color: colors.onSurface,
                  }}
                >
                  {s.name}
                </Text>
                {s.description && (
                  <Text
                    style={{
                      marginTop: 2,
                      fontSize: tokens.typography.sizes.xs,
                      color: colors.onSurfaceVariant,
                    }}
                  >
                    {s.description}
                  </Text>
                )}
              </Card.Content>
              <Card.Actions>
                <Button compact mode="text" textColor={colors.primary}>
                  View
                </Button>
              </Card.Actions>
            </Card>
          ))}
        </View>
      </ScrollView>

      <ScrollTop visible={showScrollTop} onPress={scrollToTop} />
    </View>
  );
}
