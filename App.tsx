import { StyleSheet, Text, View } from "react-native";
import Home from "./src/screens/home";
import Signup from "./src/screens/auth/signup";
import Login from "./src/screens/auth/login";

export default function App() {
  return <Login />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
