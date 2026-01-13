import { useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
} from "react-native";

type UseScrollOptions = {
  threshold?: number; // Distance from bottom to consider "scrolled from bottom"
};

export function useScroll({ threshold = 20 }: UseScrollOptions = {}) {
  const scrollRef = useRef<ScrollView>(null);
  const [isScrolledToBottom, setIsScrolledToBottom] = useState(true);
  const [isScrolledFromBottom, setIsScrolledFromBottom] = useState(false);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
    const isAtBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - 1; // -1 for floating point inaccuracies
    const scrolledUp =
      contentSize.height - (layoutMeasurement.height + contentOffset.y) >
      threshold;

    setIsScrolledToBottom(isAtBottom);
    setIsScrolledFromBottom(scrolledUp);
  };

  const scrollToBottom = (animated = true) => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated });
    }
  };

  const scrollToTop = (animated = true) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ y: 0, animated });
    }
  };

  return {
    scrollRef,
    onScroll,
    isScrolledToBottom,
    isScrolledFromBottom,
    scrollToBottom,
    scrollToTop,
  };
}