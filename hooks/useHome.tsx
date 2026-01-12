import { useMemo, useState } from "react";
import {
  MessageCircle,
  CreditCard,
  Wifi,
  Smartphone,
} from "lucide-react-native";

/* ================= TYPES ================= */

export type UserPlan = {
  name: string;
  price: number;
  cycle: "monthly" | "yearly";
};

export type UsageItem = {
  label: string;
  used: number;
  total: number;
  unit: string;
};

export type Service = {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  featured?: boolean;
};

export type Billing = {
  amountDue: number;
  dueDate: string;
  expiryDate: string;
};

export type SupportFAQ = {
  id: string;
  question: string;
  answer: string;
};

export type SupportTopic = {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  faqs: SupportFAQ[];
};

export type HomeData = {
  msisdn: string;
  plan: UserPlan;
  billing: Billing;
  usage: UsageItem[];
  services: Service[];
  featuredServices: Service[];
};

/* ================= DEMO DATA ================= */

const demoData: HomeData = {
  msisdn: "012-3456789",
  plan: {
    name: "UMobile GX38",
    price: 38,
    cycle: "monthly",
  },
  billing: {
    amountDue: 38,
    dueDate: "2026-01-25",
    expiryDate: "2026-02-24",
  },
  usage: [
    { label: "Data", used: 12.5, total: 120, unit: "GB" },
    { label: "Calls", used: 320, total: 9999, unit: "min" },
    { label: "SMS", used: 45, total: 9999, unit: "sms" },
  ],
  services: [
    { id: "5g", name: "5G Access", active: true },
    { id: "hotspot", name: "Hotspot", active: true },
    { id: "roaming", name: "Roaming", active: false },
    { id: "intl", name: "International Calls", active: false },
  ],
  featuredServices: [
    {
      id: "addon-data",
      name: "Data Booster",
      description: "Add extra high-speed data instantly",
      active: false,
      featured: true,
    },
    {
      id: "roaming-pack",
      name: "Roaming Pass",
      description: "Stay connected overseas",
      active: false,
      featured: true,
    },
  ],
};

/* ================= HOOK ================= */

export function useHome() {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const data = useMemo<HomeData>(() => demoData, []);

  const usage = useMemo(
    () =>
      data.usage.map((u) => ({
        ...u,
        percentage: Math.min(100, (u.used / u.total) * 100),
        remaining: Math.max(0, u.total - u.used),
      })),
    [data.usage]
  );

  const activeServices = useMemo(
    () => data.services.filter((s) => s.active),
    [data.services]
  );

  const supportTopics = useMemo<SupportTopic[]>(
    () => [
      {
        id: "billing",
        title: "Billing & Payment",
        subtitle: "Bills, charges, payment issues",
        icon: CreditCard,
        faqs: [
          {
            id: "bill-1",
            question: "Why is my bill higher than usual?",
            answer:
              "Your bill may include add-ons, prorated charges, or outstanding balance.",
          },
          {
            id: "bill-2",
            question: "How do I pay my bill?",
            answer:
              "You can pay via online banking, cards, or UMobile app payment.",
          },
        ],
      },
      {
        id: "network",
        title: "Network & Coverage",
        subtitle: "Slow data, no signal, outages",
        icon: Wifi,
        faqs: [
          {
            id: "net-1",
            question: "Why is my internet slow?",
            answer:
              "Network congestion or weak coverage may affect your speed.",
          },
          {
            id: "net-2",
            question: "No signal in my area",
            answer: "Check coverage map or restart your device to reconnect.",
          },
        ],
      },
      {
        id: "plan",
        title: "Plan & Add-ons",
        subtitle: "Change plan, buy add-ons",
        icon: Smartphone,
        faqs: [
          {
            id: "plan-1",
            question: "How do I change my plan?",
            answer:
              "You can switch plans anytime from the Plan section in the app.",
          },
          {
            id: "plan-2",
            question: "What add-ons are available?",
            answer:
              "Data boosters and roaming passes are available as add-ons.",
          },
        ],
      },
      {
        id: "support",
        title: "Talk to Support",
        subtitle: "Chat with customer service",
        icon: MessageCircle,
        faqs: [
          {
            id: "sup-1",
            question: "When can I contact support?",
            answer: "Customer support is available daily from 8am to 10pm.",
          },
        ],
      },
    ],
    []
  );

  const selectedTopic = useMemo(
    () => supportTopics.find((t) => t.id === selectedTopicId) || null,
    [supportTopics, selectedTopicId]
  );

  return {
    data,
    plan: data.plan,
    billing: data.billing,
    usage,
    services: data.services,
    activeServices,
    featuredServices: data.featuredServices,
    supportTopics,

    selectedTopic,
    selectSupportTopic: setSelectedTopicId,
    clearSupportTopic: () => setSelectedTopicId(null),
  };
}
