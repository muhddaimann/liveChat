import { useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import { useTabs } from "../contexts/tabContext";
import { useScroll } from "../hooks/useScroll";

type Options = {
  hideOffset?: number;
  threshold?: number;
  settleDelay?: number;
  scrollTopOffset?: number;
};

export function useScrollTabs({
  hideOffset = 64,
  threshold = 4,
  settleDelay = 120,
  scrollTopOffset = 240,
}: Options = {}) {
  const { hideTabs, showTabs } = useTabs();

  const { scrollRef, onScroll: useScrollOnScroll, scrollToTop: useScrollToTop } = useScroll();
  const lastY = useRef(0);
  const lastAction = useRef<"hide" | "show" | null>(null);
  const settleTimer = useRef<NodeJS.Timeout | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    useScrollOnScroll(e);
    const y = e.nativeEvent.contentOffset.y;
    const diff = y - lastY.current;

    if (settleTimer.current) clearTimeout(settleTimer.current);

    setShowScrollTop(y > scrollTopOffset);

    if (y <= 0) {
      if (lastAction.current !== "show") {
        showTabs();
        lastAction.current = "show";
      }
      lastY.current = y;
      return;
    }

    if (diff > threshold && y > hideOffset) {
      if (lastAction.current !== "hide") {
        hideTabs();
        lastAction.current = "hide";
      }
    }

    if (diff < -threshold) {
      if (lastAction.current !== "show") {
        showTabs();
        lastAction.current = "show";
      }
    }

    settleTimer.current = setTimeout(() => {
      lastAction.current = null;
    }, settleDelay);

    lastY.current = y;
  };

  const scrollToTop = () => {
    useScrollToTop();
  };

  return {
    scrollRef,
    onScroll,
    showScrollTop,
    scrollToTop,
  };
}
