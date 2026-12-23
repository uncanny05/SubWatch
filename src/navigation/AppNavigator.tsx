import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppStack } from "../utils/types";
import AddPayment from "../screens/addPayment";
import Details from "../screens/details";
import History from "../screens/history";
import Notification from "../screens/notification";
import TabNav from "./TabNavigator";

const AppNav = createNativeStackNavigator<AppStack>();

export default function AppScreens() {
    return (
        <AppNav.Navigator screenOptions={{
            headerShown: false
        }}>
            <AppNav.Screen name="MainTabs" component={TabNav} /> 
            <AppNav.Screen name="AddPayment" component={AddPayment} /> 
            <AppNav.Screen name="Details" component={Details} />
            <AppNav.Screen name="History" component={History} />
            <AppNav.Screen name="Notifications" component={Notification} />
        </AppNav.Navigator>
    );
}