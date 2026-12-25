import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from "react-native";
import { Colors } from "../../utils/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { SafeAreaView } from "react-native-safe-area-context";
import { InputField } from "../../components/auth/InputField";
import { MyButton } from "../../components/common/MyButton";
import {useNavigation} from "@react-navigation/native"
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import { AuthStack } from "../../utils/types";
import {useForm, Controller} from "react-hook-form";

type SignupType = NativeStackNavigationProp<AuthStack, "Signup">;

export default function Signup() {
  type FormData = {
    fullName: string;
    email: string;
    password: string;
    passwordConfirmation: string;
  }
  const navigation = useNavigation<SignupType>();
  // const form = useForm(); - Creates the Form Manager.
  // But rather than keeping everything inside form, developers usually extract the tools they need:

  // Controller acts as the bridge between TextInput & React Hook Form
  
  // First, define the information your form will collect:
  // Think of handleSubmit as a security checkpoint.
  // Before your onSubmit function runs, React Hook Form checks whether the form passes its validation rules.


  const {control, handleSubmit, formState: {errors}} = useForm<FormData>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      passwordConfirmation: ""
    }
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  }
  return (
    <SafeAreaView style={{flex: 1}}>
     <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{flex: 1}}
     >
      <ScrollView
       contentContainerStyle={styles.container}
       keyboardShouldPersistTaps="handled"
      >
         <Image
          style={styles.logo}
          source={require("../../../assets/images/logo.png")}
        />

        <View style={styles.header}>
          <Text style={styles.title}>Create an account</Text>
          <Text style={styles.subTitle}>Get started with SubWatch.</Text>
        </View>

        <View style={styles.form}>
         <Controller 
          control={control}
          name="fullName"
          render={({field: {value, onChange, onBlur}}) => (
            <InputField
              placeholder="Full Name"
              icon="person-outline"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
          />
          )}
          />

          <Controller 
           control={control}
           name="email"
           render={({field: {value, onBlur, onChange}}) => (
            <InputField
              placeholder="Email"
              icon="mail-outline"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
          />
           )}
          />

          <Controller 
           control={control}
           name="password"
           render={({field: {onChange, onBlur, value}}) => (
            <InputField
              placeholder="Password"
              icon="lock-closed-outline"
              isPassword
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
          />
           )}
          />

          <Controller 
           control={control}
           name="passwordConfirmation"
           render={({field: {onChange, onBlur, value}}) => (
            <InputField
              placeholder="Password Confirmation"
              icon="lock-closed-outline"
              isPassword
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
          />
           )}
          />
        </View>

        <View style={styles.btnsView}>
          <MyButton title="Sign up" onPress={handleSubmit(onSubmit)}  />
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
          <Text style={styles.bottomText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.bottomLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
     </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.surface,
    paddingHorizontal: wp("5%"),
    justifyContent: "center",
    gap: hp("3%"),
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
