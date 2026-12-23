import {View, Text, StyleSheet} from "react-native";
import { Colors } from "../../utils/colors";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen";
import { LinearGradient } from "expo-linear-gradient";

export function SummaryCard()  {
    return (
        <LinearGradient 
            colors={[ "#30256F", Colors.primary, Colors.primaryLight]} 
            style={styles.card}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            locations={[0, 0.6, 1]}
        
        >
            <Text style={styles.label}>ESTIMATED MONTHLY SPENDING</Text>
            <Text style={styles.primaryAmount}>$67,000</Text>
            <Text style={styles.secondaryInfo}>Yearly estimate: $804,000</Text>
        </LinearGradient>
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
        fontFamily: "SemiBold",
    },
    primaryAmount: {
        fontSize: wp("7%"),
        color: Colors.surface,
        fontFamily: "Bold",
    },
    secondaryInfo: {
        fontSize: wp("4"),
        color: Colors.lightPrimary,
        fontFamily: "Medium",
    },
})