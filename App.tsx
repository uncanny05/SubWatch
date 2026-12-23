import { StyleSheet, Text, View } from "react-native";
import Home from "./src/screens/home";
import Signup from "./src/screens/auth/signup";
import Login from "./src/screens/auth/login";
import AddPayment from "./src/screens/addPayment";
import {useFonts} from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import RootNavigator from "./src/navigation/RootNavigator";

SplashScreen.preventAutoHideAsync();

export default function App() {
  // Loads the our fonts to our project
  const [loaded, error] = useFonts({
    Regular: require("./assets/fonts/Sora/static/Sora-Regular.ttf"),
    Medium: require("./assets/fonts/Sora/static/Sora-Medium.ttf"),
    SemiBold: require("./assets/fonts/Sora/static/Sora-SemiBold.ttf"),
    Bold: require("./assets/fonts/Sora/static/Sora-Bold.ttf"),
  });

  useEffect(() => {
    // Removes splash screen once font is loaded
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]); 

  if (!loaded && !error) {
    return null
  }

  return <RootNavigator />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
