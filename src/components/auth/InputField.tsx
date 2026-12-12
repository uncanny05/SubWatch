import {View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardTypeOptions} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../utils/colors";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen"

type IoniconsName = keyof typeof Ionicons.glyphMap;

type InputFieldProp = {
    placeholder: string;
    icon: IoniconsName;
    isPassword?: boolean;
    onPress?: () => void;
    keyboardType?: KeyboardTypeOptions;
}


export function InputField({placeholder, icon, onPress, isPassword, keyboardType}: InputFieldProp) {
    return (
         <View style={styles.inputView}>
            <Ionicons
            style={styles.inputIcon}
            name={icon}
            size={35}
            color={Colors.primary}
            />
            <TextInput 
                style={styles.input} 
                placeholder={placeholder} 
                onPress={onPress} 
                secureTextEntry={isPassword}
                keyboardType={keyboardType}
            />

           { isPassword && <TouchableOpacity>
            <Ionicons
              style={styles.inputIcon}
              name="eye-off-outline"
              size={35}
              color={Colors.primary}
            />
          </TouchableOpacity>}
        </View>
    )
}

const styles = StyleSheet.create({
    inputView: {
        flexDirection: "row",
        gap: wp("2%"),
        alignItems: "center",
        minHeight: 68,
        paddingHorizontal: wp("3%"),
        borderWidth: 2,
        borderRadius: 34,
        borderColor: Colors.border,
        backgroundColor: Colors.background,
      },
      inputIcon: {},
      input: {
        flex: 1,
        fontSize: wp("4%"),
        color: Colors.text,
      },
})