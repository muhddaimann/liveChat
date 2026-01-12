import React, { useEffect } from "react";
import { View, ScrollView, Pressable } from "react-native";
import { useTheme, Text, Card, Button } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import Header from "../../../components/shared/header";
import { useHome } from "../../../hooks/useHome";
import { useTabs } from "../../../contexts/tabContext";

export default function Support() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { hideTabs, showTabs } = useTabs();

  const {
    supportTopics,
    selectedTopic,
    selectSupportTopic,
    clearSupportTopic,
  } = useHome();

  useEffect(() => {
    hideTabs();
    return () => {
      showTabs();
    };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="Support"
        subtitle={
          selectedTopic ? selectedTopic.title : "How can we help you today?"
        }
      />

      <ScrollView
        bounces={false}
        contentContainerStyle={{
          padding: tokens.spacing.md,
          paddingBottom: tokens.spacing["3xl"],
        }}
      >
        {!selectedTopic && (
          <>
            <Text
              style={{
                marginBottom: tokens.spacing.sm,
                fontSize: tokens.typography.sizes.sm,
                color: colors.onSurfaceVariant,
              }}
            >
              Choose a topic below and you’ll be guided to the next step.
            </Text>

            {supportTopics.map((t) => {
              const Icon = t.icon;
              return (
                <Card
                  key={t.id}
                  style={{
                    marginBottom: tokens.spacing.sm,
                    borderRadius: tokens.radii.md,
                    backgroundColor: colors.surface,
                  }}
                >
                  <Pressable
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      padding: tokens.spacing.md,
                    }}
                    android_ripple={{ color: colors.onSurfaceVariant }}
                    onPress={() => selectSupportTopic(t.id)}
                  >
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: tokens.radii.full,
                        backgroundColor: colors.surfaceVariant,
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: tokens.spacing.md,
                      }}
                    >
                      <Icon size={20} color={colors.primary} />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          fontSize: tokens.typography.sizes.md,
                          fontWeight: tokens.typography.weights.semibold,
                          color: colors.onSurface,
                        }}
                      >
                        {t.title}
                      </Text>
                      <Text
                        style={{
                          marginTop: 2,
                          fontSize: tokens.typography.sizes.sm,
                          color: colors.onSurfaceVariant,
                        }}
                      >
                        {t.subtitle}
                      </Text>
                    </View>
                  </Pressable>
                </Card>
              );
            })}
          </>
        )}

        {selectedTopic && (
          <>
            <Text
              style={{
                marginBottom: tokens.spacing.sm,
                fontSize: tokens.typography.sizes.sm,
                color: colors.onSurfaceVariant,
              }}
            >
              Select a related question below.
            </Text>

            {selectedTopic.faqs.map((f) => (
              <Card
                key={f.id}
                style={{
                  marginBottom: tokens.spacing.sm,
                  borderRadius: tokens.radii.md,
                  backgroundColor: colors.surface,
                }}
              >
                <Card.Content>
                  <Text
                    style={{
                      fontSize: tokens.typography.sizes.md,
                      fontWeight: tokens.typography.weights.semibold,
                      color: colors.onSurface,
                    }}
                  >
                    {f.question}
                  </Text>
                  <Text
                    style={{
                      marginTop: tokens.spacing.xs,
                      fontSize: tokens.typography.sizes.sm,
                      color: colors.onSurfaceVariant,
                    }}
                  >
                    {f.answer}
                  </Text>
                </Card.Content>
              </Card>
            ))}

            <View
              style={{
                marginTop: tokens.spacing.md,
                gap: tokens.spacing.sm,
              }}
            >
              <Button
                mode="contained"
                style={{ borderRadius: tokens.radii.pill }}
                onPress={() => {}}
              >
                Connect to Live Chat
              </Button>

              <Button
                mode="text"
                textColor={colors.primary}
                onPress={clearSupportTopic}
              >
                Choose another topic
              </Button>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
