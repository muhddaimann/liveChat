import { useEffect, useState } from "react";
import { Keyboard, Platform, ScrollView } from "react-native";

type UseKeyboardOptions = {
  onShow?: () => void;
  onHide?: () => void;
  scrollRef?: React.RefObject<ScrollView | null>;
  autoScrollBottom?: boolean;
};

export function useKeyboard({
  onShow,
  onHide,
  scrollRef,
  autoScrollBottom = false,
}: UseKeyboardOptions = {}) {
  const [visible, setVisible] = useState(false);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (e) => {
      setVisible(true);
      setHeight(e.endCoordinates?.height ?? 0);
      onShow?.();

      if (autoScrollBottom && scrollRef?.current) {
        requestAnimationFrame(() => {
          scrollRef.current?.scrollToEnd({ animated: true });
        });
      }
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      setVisible(false);
      setHeight(0);
      onHide?.();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [onShow, onHide, autoScrollBottom, scrollRef]);

  return {
    keyboardVisible: visible,
    keyboardHeight: height,
  };
}
