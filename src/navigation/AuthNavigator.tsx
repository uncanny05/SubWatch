import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthStack } from "../utils/types";
import Login from "../screens/auth/login";
import Signup from "../screens/auth/signup";


const AuthNav = createNativeStackNavigator<AuthStack>();

export default function AuthScreens() {
    return (
        <AuthNav.Navigator 
         screenOptions={{headerShown: false}}
        >
            <AuthNav.Screen name="Login" component={Login} />
            <AuthNav.Screen name="Signup" component={Signup} />
        </AuthNav.Navigator>
    )
}