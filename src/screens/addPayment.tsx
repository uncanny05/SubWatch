import {View, Text, StyleSheet} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

export default function AddPayment() {
   return (
    <SafeAreaView style={styles.container}>
        <Text>Add Payment Screen</Text>
    </SafeAreaView>
   )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f4f4f4",
    },
})