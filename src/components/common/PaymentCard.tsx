import { Ionicons } from "@expo/vector-icons";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";
import { Colors } from "../../utils/colors";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen";

type PaymentCardProp = {
    name: string;
    dueDate: string;
    price: number;
    category?: string
}

export function PaymentCard({name, dueDate, price}: PaymentCardProp) {
    return (
        <TouchableOpacity style={styles.card}>
            <View style={styles.paymentInfo}>
                <View style={styles.categoryIcon}>
                    <Ionicons name="play" size={40} color={Colors.primary} />
                </View>
                <View style={styles.paymentDetails}>
                    <Text style={styles.paymentName} numberOfLines={2}>{name}</Text>
                    <View style={styles.dueDateContainer}>
                        <View style={styles.dueDateIndicator}></View>
                        <Text style={styles.dueDateText}>{dueDate}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.amountContainer}>
                <Text style={styles.amountText} numberOfLines={1}>${price}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: wp("3%"),
        borderBottomWidth: 2,
        borderRadius: wp("1.5%"),
        borderColor: Colors.border
    },
    paymentInfo: {
        flexDirection: "row",
        gap: wp("3.5%"),
        alignItems: "center",
        flex: 1,
        minWidth: 0,
    },
    categoryIcon: {
        backgroundColor: Colors.lightPrimary,
        padding: wp("3%"),
        borderRadius: wp("1.5%"),
        borderColor: Colors.border,
        borderWidth: 2,
        flexShrink: 0,
    },
    paymentDetails: {
        gap: hp("1%"),
        flexShrink: 1,
    },
    paymentName: {
        fontSize: wp("4%"),
        fontFamily: "Bold",
    },
    dueDateText: {
        fontSize: wp("3%"),
        fontFamily: "Regular",
    },
    dueDateIndicator: {
        height: 14,
        width: 14,
        borderRadius: 7,
        backgroundColor: Colors.primary
    },
    dueDateContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: wp("2%"),
        flexShrink: 0,
    },
    amountContainer: {
        backgroundColor: Colors.lightPrimary,
        paddingVertical: wp("2%"),
        paddingHorizontal: wp("6%"),
        borderRadius: wp("5%"),
        borderColor: Colors.border,
        borderWidth: 1,
        maxWidth: "40%",
    },
    amountText: {
        fontSize: wp("4%"),
        fontFamily: "Bold",
    },
})
