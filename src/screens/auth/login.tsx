import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../utils/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { SafeAreaView } from "react-native-safe-area-context";
import { InputField } from "../../components/auth/InputField";
import { MyButton } from "../../components/common/MyButton";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import { AuthStack } from "../../utils/types";

type LoginProp = NativeStackNavigationProp<AuthStack, "Login">;

export default function Login() {
  const navigation = useNavigation<LoginProp>();
  return (
    <SafeAreaView style={styles.container}>
      <Image
        style={styles.logo}
        source={require("../../../assets/images/logo.png")}
      />

      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subTitle}>Enter your credentials to continue.</Text>
      </View>

      <View style={styles.form}>
        <InputField
            placeholder="Email"
            icon="mail-outline"
        />

        <InputField
            placeholder="Password"
            icon="lock-closed-outline"
            isPassword
        />
      </View>

      <View style={styles.btnsView}>
        <MyButton title="Sign up"  />
        <View style={styles.lineView}>
          <View style={styles.line}></View>
          <Text style={styles.lineText}>OR</Text>
          <View style={styles.line}></View>
        </View>

        <MyButton 
          title="Continue with google" 
          image={require("../../../assets/images/google.png")} 
          color={Colors.background}
          border
          colorText={Colors.text}
        />
      </View>
      <View style={styles.bottomView}>
        <Text style={styles.bottomText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.bottomLink}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
    paddingHorizontal: wp("5%"),
    justifyContent: "center",
    gap: hp("4%"),
  },
  logo: {
    height: wp("25%"),
    aspectRatio: 1,
    alignSelf: "center",
  },
  header: {
    alignItems: "center",
    gap: hp("0.8%"),
  },
  title: {
    fontSize: wp("7%"),
    fontWeight: "bold",
    color: Colors.text,
  },
  subTitle: {
    fontSize: wp("4.2%"),
    color: Colors.textSecondary,
  },
  form: {
    width: "100%",
    gap: hp("3%"),
  },
  btnsView: {
    width: "100%",
    gap: hp("1.5%"),
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "silver",
  },
  lineView: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("5%"),
  },
  lineText: {
    fontSize: wp("3.5%"),
  },
  googleBtn: {
    minHeight: 68,
    borderRadius: 34,
    backgroundColor: Colors.background,
    padding: wp("3%"),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.border,
    flexDirection: "row",
    gap: wp("2%"),
  },
  googleBtnText: {
    fontSize: wp("4%"),
    color: Colors.text,
  },
  bottomView: {
    flexDirection: "row",
    gap: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomText: {
    fontSize: wp("3.5%"),
  },
  bottomLink: {
    fontSize: wp("3.5%"),
    color: Colors.primary,
    fontWeight: "bold",
    flexWrap: "wrap",
  },
});
