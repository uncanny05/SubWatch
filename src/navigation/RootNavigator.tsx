import {NavigationContainer} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthScreens from "./AuthNavigator";
import AppScreens from "./AppNavigator";


const AppNav = createNativeStackNavigator();

const isLoggedIn = false;

export default function RootNavigator() {
    return (
        <NavigationContainer>
           {isLoggedIn ? <AppScreens /> : <AuthScreens />}
        </NavigationContainer>
    )
}