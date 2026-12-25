import {View, Text, StyleSheet, TouchableOpacity, ImageSourcePropType, Image} from "react-native";
import { Colors } from "../../utils/colors";
import {widthPercentageToDP as wp} from "react-native-responsive-screen";
import {Ionicons} from "@expo/vector-icons";

type IoniconsName = keyof typeof Ionicons.glyphMap;

type MyButtonProp = {
    title: string;
    color?: string;
    colorText?: string;
    image?: ImageSourcePropType;
    icon?: IoniconsName;
    border?: boolean;
    onPress?: () => void;   
}

export function MyButton({title, color, colorText, image, border, onPress}: MyButtonProp) {
    return (
        <TouchableOpacity 
        style={[styles.signupBtn, (color && {backgroundColor: color}), (border && {borderWidth: 2, borderColor: Colors.border})]}
        onPress={onPress}
        >
           {image && <Image
                style={{ height: 35, width: 35 }}
                source={image}
                resizeMode="contain"
            />}

            <Text style={[styles.signupBtnText, (colorText && {color: colorText})]}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    signupBtn: {
        minHeight: 68,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: wp("2%"),
        borderRadius: 34,
      },
      signupBtnText: {
        fontSize: wp("4%"),
        color: Colors.surface,
        fontWeight: "700",
      },
})