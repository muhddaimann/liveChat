import React, {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { Animated, Easing } from "react-native";

type TabContextValue = {
  hidden: boolean;
  animatedStyle: {
    opacity: Animated.AnimatedInterpolation<number>;
    transform: { translateY: Animated.AnimatedInterpolation<number> }[];
  };
  hideTabs: () => void;
  showTabs: () => void;
};

const TAB_OFFSET = 120;
const DURATION = 240;

const TabContext = createContext<TabContextValue | null>(null);

export function TabProvider({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const animating = useRef(false);

  const animateTo = (to: number) => {
    if (animating.current) return;
    animating.current = true;

    Animated.timing(progress, {
      toValue: to,
      duration: DURATION,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      animating.current = false;
    });
  };

  const value = useMemo(
    () => ({
      hidden,
      hideTabs: () => {
        if (!hidden) {
          setHidden(true);
          animateTo(1);
        }
      },
      showTabs: () => {
        if (hidden) {
          setHidden(false);
          animateTo(0);
        }
      },
      animatedStyle: {
        opacity: progress.interpolate({
          inputRange: [0, 0.7, 1],
          outputRange: [1, 0.6, 0],
        }),
        transform: [
          {
            translateY: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, TAB_OFFSET],
            }),
          },
        ],
      },
    }),
    [hidden]
  );

  return <TabContext.Provider value={value}>{children}</TabContext.Provider>;
}

export function useTabs() {
  const ctx = useContext(TabContext);
  if (!ctx) throw new Error("useTabs must be used within TabProvider");
  return ctx;
}
