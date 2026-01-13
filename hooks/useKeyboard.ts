import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

type UseKeyboardOptions = {
  onShow?: () => void;
  onHide?: () => void;
};

export function useKeyboard({ onShow, onHide }: UseKeyboardOptions = {}) {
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
  }, [onShow, onHide]);

  return {
    keyboardVisible: visible,
    keyboardHeight: height,
  };
}
