import React, { useEffect, useRef, useState } from "react";
import { View, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import {
  useTheme,
  Text,
  Card,
  ActivityIndicator,
  Button,
  Avatar,
  Divider,
} from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import Header from "../../../components/shared/header";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTabs } from "../../../contexts/tabContext";
import { useLive } from "../../../hooks/useLive";
import { useKeyboard } from "../../../hooks/useKeyboard";
import ChatComposer from "../../../components/shared/chatComposer";

export default function Live() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const router = useRouter();
  const { topic } = useLocalSearchParams<{ topic?: string }>();
  const { hideTabs, showTabs } = useTabs();
  const { meta, messages, sendUserMessage, endChat } = useLive(topic);
  const [text, setText] = useState("");
  const scrollRef = useRef<ScrollView>(null);

  useKeyboard({
    scrollRef,
    autoScrollBottom: true,
  });

  useEffect(() => {
    hideTabs();
    return () => showTabs();
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
  }, [messages]);

  const isConnected = meta.status === "connected";

  const handleEnd = () => {
    endChat();
    router.back();
  };

  const handleSend = () => {
    if (!text.trim()) return;
    sendUserMessage(text.trim());
    setText("");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="Live Support"
        subtitle={
          isConnected
            ? `Agent • ${meta.agent?.name}`
            : topic
            ? `Topic: ${topic}`
            : "Connecting…"
        }
        rightSlot={
          <Button
            mode={isConnected ? "contained" : "text"}
            buttonColor={isConnected ? colors.error : undefined}
            textColor={isConnected ? colors.onError : colors.error}
            onPress={handleEnd}
          >
            {isConnected ? "End" : "Cancel"}
          </Button>
        }
      />

      {!isConnected && (
        <View
          style={{
            flex: 1,
            padding: tokens.spacing.lg,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Card
            style={{
              width: "100%",
              borderRadius: tokens.radii.lg,
              backgroundColor: colors.surface,
            }}
          >
            <Card.Content
              style={{
                alignItems: "center",
                paddingVertical: tokens.spacing["2xl"],
              }}
            >
              <ActivityIndicator size="large" color={colors.primary} />
              <Text
                style={{
                  marginTop: tokens.spacing.md,
                  fontSize: tokens.typography.sizes.md,
                  fontWeight: tokens.typography.weights.semibold,
                  color: colors.onSurface,
                }}
              >
                Preparing your chat…
              </Text>
              <Text
                style={{
                  marginTop: tokens.spacing.xs,
                  fontSize: tokens.typography.sizes.sm,
                  color: colors.onSurfaceVariant,
                  textAlign: "center",
                }}
              >
                You’ll be able to type once connected.
              </Text>
            </Card.Content>
          </Card>
        </View>
      )}

      {isConnected && (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={tokens.spacing["3xl"]}
        >
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={{
              padding: tokens.spacing.md,
              paddingBottom: tokens.spacing["3xl"],
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled"
          >
            {messages.map((m) => {
              const isUser = m.from === "user";

              return (
                <View
                  key={m.id}
                  style={{
                    marginBottom: tokens.spacing.sm,
                    flexDirection: isUser ? "row-reverse" : "row",
                    alignItems: "flex-end",
                    gap: tokens.spacing.xs,
                  }}
                >
                  {!isUser && (
                    <Avatar.Text
                      size={28}
                      label={(meta.agent?.name ?? "A")[0]}
                      style={{ backgroundColor: colors.surfaceVariant }}
                      color={colors.onSurfaceVariant}
                    />
                  )}

                  <View style={{ maxWidth: "78%" }}>
                    <Card
                      style={{
                        borderRadius: tokens.radii.lg,
                        backgroundColor: isUser
                          ? colors.primary
                          : colors.surface,
                      }}
                    >
                      <Card.Content
                        style={{
                          paddingVertical: tokens.spacing.sm,
                          paddingHorizontal: tokens.spacing.md,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: tokens.typography.sizes.sm,
                            color: isUser ? colors.onPrimary : colors.onSurface,
                          }}
                        >
                          {m.text}
                        </Text>
                      </Card.Content>
                    </Card>

                    <Text
                      style={{
                        marginTop: 2,
                        fontSize: tokens.typography.sizes.xs,
                        color: colors.onSurfaceVariant,
                        textAlign: isUser ? "right" : "left",
                      }}
                    >
                      {new Date(m.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <Divider />

          <ChatComposer
            value={text}
            onChange={setText}
            onSend={handleSend}
            onSuggestionPress={setText}
            disabled={!isConnected}
          />
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
