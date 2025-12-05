import { useEffect } from "react";
import { Redirect } from "expo-router";
import { useUserStore } from "../store/userStore";

export default function Index() {
  const loadUser = useUserStore((state) => state.loadUser);

  useEffect(() => {
    loadUser();
  }, []);

  return <Redirect href="/(tabs)/feed" />;
}
