import { Tabs } from "expo-router";
import CustomTab from "../../components/shared/customTab";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTab {...props} />}
    >
      <Tabs.Screen name="a" />
      <Tabs.Screen name="b" />
    </Tabs>
  );
}
