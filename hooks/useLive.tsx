// hooks/useLive.ts
import { useEffect, useMemo, useRef, useState } from "react";

export type LiveAgent = {
  id: string;
  name: string;
  avatar?: string;
};

export type LiveMessage = {
  id: string;
  from: "user" | "agent" | "system";
  text: string;
  timestamp: number;
};

type LiveStatus = "connecting" | "queued" | "connected" | "ended";

const AGENT_POOL: LiveAgent[] = [
  { id: "a1", name: "Aina" },
  { id: "a2", name: "Daniel" },
  { id: "a3", name: "Farah" },
];

export function useLive(topicId?: string) {
  const [status, setStatus] = useState<LiveStatus>("connecting");
  const [queuePosition, setQueuePosition] = useState<number | null>(null);
  const [agent, setAgent] = useState<LiveAgent | null>(null);
  const [messages, setMessages] = useState<LiveMessage[]>([]);

  const timers = useRef<NodeJS.Timeout[]>([]);

  const pushMessage = (msg: LiveMessage) =>
    setMessages((prev) => [...prev, msg]);

  useEffect(() => {
    pushMessage({
      id: "sys-connecting",
      from: "system",
      text: "Connecting you to a live agent…",
      timestamp: Date.now(),
    });

    const queueTimer = setTimeout(() => {
      setStatus("queued");
      setQueuePosition(Math.floor(Math.random() * 3) + 1);

      pushMessage({
        id: "sys-queued",
        from: "system",
        text: "All agents are busy. You’ve been placed in queue.",
        timestamp: Date.now(),
      });
    }, 1200);

    const connectTimer = setTimeout(() => {
      const picked = AGENT_POOL[Math.floor(Math.random() * AGENT_POOL.length)];
      setAgent(picked);
      setStatus("connected");
      setQueuePosition(null);

      pushMessage({
        id: "sys-connected",
        from: "system",
        text: `You’re now connected with ${picked.name}.`,
        timestamp: Date.now(),
      });

      pushMessage({
        id: "agent-hello",
        from: "agent",
        text: `Hi 👋 I’m ${picked.name}. I see you’re asking about ${
          topicId ?? "your issue"
        }. How can I help?`,
        timestamp: Date.now() + 500,
      });
    }, 3500);

    timers.current.push(queueTimer, connectTimer);

    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, [topicId]);

  const sendUserMessage = (text: string) => {
    if (status !== "connected") return;

    const userMsg: LiveMessage = {
      id: `u-${Date.now()}`,
      from: "user",
      text,
      timestamp: Date.now(),
    };

    pushMessage(userMsg);

    const replyTimer = setTimeout(() => {
      pushMessage({
        id: `a-${Date.now()}`,
        from: "agent",
        text: "Thanks for the details. Let me check that for you now.",
        timestamp: Date.now(),
      });
    }, 1200);

    timers.current.push(replyTimer);
  };

  const endChat = () => {
    setStatus("ended");
    pushMessage({
      id: "sys-ended",
      from: "system",
      text: "Chat ended. Thanks for contacting UMobile Support.",
      timestamp: Date.now(),
    });
  };

  const meta = useMemo(
    () => ({
      status,
      queuePosition,
      agent,
      topicId,
    }),
    [status, queuePosition, agent, topicId]
  );

  return {
    meta,
    messages,
    sendUserMessage,
    endChat,
  };
}
