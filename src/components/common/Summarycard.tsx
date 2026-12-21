import {View, Text, StyleSheet} from "react-native";
import { Colors } from "../../utils/colors";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen";

export function SummaryCard()  {
    return (
        <View style={styles.card}>
            <Text style={styles.label}>ESTIMATED MONTHLY SPENDING</Text>
            <Text style={styles.primaryAmount}>$67,000</Text>
            <Text style={styles.secondaryInfo}>Yearly estimate: $804,000</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.primary,
        padding: 24,
        borderRadius: 16,
    },
    label: {
        fontSize: wp("4%"),
        color: Colors.lightPrimary,
        fontWeight: "600",
    },
    primaryAmount: {
        fontSize: wp("7%"),
        color: Colors.surface,
        fontWeight: "bold",
    },
    secondaryInfo: {
        fontSize: wp("4"),
        color: Colors.lightPrimary,
        fontWeight: "600",
    },
})