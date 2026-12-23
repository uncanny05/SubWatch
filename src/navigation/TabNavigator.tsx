import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TabStack } from "../utils/types";
import Home from "../screens/home";
import Payments from "../screens/payments";
import Insights from "../screens/insights";
import Profile from "../screens/profile";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors } from "../utils/colors";

const Tabs = createBottomTabNavigator<TabStack>();

export default function TabNav() {
    return (
        <Tabs.Navigator 
         screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: Colors.primary,
            tabBarStyle: {
                height: 70,
                paddingTop: 8,
                paddingBottom: 8,
                borderTopWidth: 1,
                borderTopColor: "#E8E5F0",
            },
            tabBarLabelStyle: {fontFamily: "Bold", fontSize: 12},
            tabBarIconSize: 28,
         }}
         >
            <Tabs.Screen 
             name="Home" 
             component={Home}
             options={{
                tabBarIcon: ({focused, size, color}) => (
                    <MaterialCommunityIcons name={focused ? "home" : "home-outline" } color={color} size={size} />
                )
             }} 
            />
            <Tabs.Screen 
             name="Payments" 
             component={Payments}
             options={{
                tabBarIcon: ({focused, size, color}) => (
                    <Ionicons name={focused ? "card" : "card-outline" } color={color} size={size} />
                )
             }} 
            />
            <Tabs.Screen 
             name="Insights" 
             component={Insights}
             options={{
                tabBarIcon: ({focused, size, color}) => (
                    <Ionicons name={focused ? "stats-chart" : "stats-chart-outline" } color={color} size={size} />
                )
             }} 
            />
            <Tabs.Screen 
             name="Profile" 
             component={Profile}
             options={{
                tabBarIcon: ({focused, size, color}) => (
                    <Ionicons name={focused ? "person" : "person-outline" } color={color} size={size} />
                )
             }} 
            />
            
        </Tabs.Navigator>
    )
}