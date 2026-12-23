import { View, StyleSheet, Image, Text, TouchableOpacity, FlatList, ScrollView } from "react-native";
import {SafeAreaView} from "react-native-safe-area-context"
import { Colors } from "../utils/colors";
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from "react-native-responsive-screen";
import {Ionicons} from "@expo/vector-icons";
import { SummaryCard } from "../components/common/Summarycard";
import { PaymentCard } from "../components/common/PaymentCard"

const payments = [
  {id: "1", name: "Netflix", price: 5000, dueDate: "today"},
  {id: "2", name: "Gym Membership", price: 12000, dueDate: "tommorrow"},
  {id: "3", name: "Rent", price: 250000, dueDate: "8 Jan"},
  {id: "4", name: "Spotify", price: 3500, dueDate: "23 March"},
  {id: "5", name: "Wifi", price: 10000, dueDate: "1 Dec"},
]
export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandContainer}>
          <Image 
            source={require("../../assets/images/logo.png")} 
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.brandNameContainer}>
            <Text style={styles.brandName}>Sub</Text>
            <Text style={[styles.brandName, {color: Colors.primary}]}>Watch</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.notificationBtn}>
          <Ionicons name="notifications-outline" size={30} color="black" />
          <View style={styles.notificationDot}></View>
        </TouchableOpacity>
      </View>

      {/* Summary Card */}
      <SummaryCard />

      {/* Info Card */}
      <View style={styles.infoCardContainer}>
        <View style={styles.infoCard}>
          <View>
            <Ionicons name="checkmark-circle-sharp" size={wp("10%")} color={Colors.primary} />
          </View>
          <View style={styles.infoCardTextContainer}>
            <Text style={styles.infoCardValue}>8</Text>
            <Text style={styles.infoCardLabel}>Active Payments</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View>
            <Ionicons name="time" size={wp("10%")} color={Colors.warning} />
          </View>
          <View style={styles.infoCardTextContainer}>
            <Text style={styles.infoCardValue}>3</Text>
            <Text style={styles.infoCardLabel}>Due soon</Text>
          </View>
        </View>
      </View>

      <View style={styles.upcomingSection}>
        <View style={styles.upcomingHeader}>
          <Text style={styles.upcomingTitle}>Upcoming Payment</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* Payment Card */}
        <View style={styles.paymentsList}>
          <FlatList 
          data={payments}
          keyExtractor={(item) => item.id}
          renderItem={({item}) => (
          <PaymentCard
            name={item.name}
            price={item.price}
            dueDate={item.dueDate}
          />
         )}
          style={{flexGrow: 1, marginBottom: hp("1%")}}
          contentContainerStyle={{paddingBottom: hp("4%")}}
          showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingHorizontal: wp("4%"),
    gap: hp("2%"),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    width: 80,
    height: 80,
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  brandNameContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  brandName: {
    fontSize: hp("3%"),
    fontFamily: "Bold",
    color: Colors.text,
    
  },
  notificationBtn: {
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    width: wp("10%"),
    aspectRatio: 1,
    borderRadius: wp("5%"),
    borderColor: Colors.border,
    borderWidth: 2,
    position: "relative",
  },
  notificationDot: {
    backgroundColor: Colors.danger,
    height: 10,
    width: 10,
    borderRadius: 5,
    position: "absolute",
    top: 9,
    right: 9,
    borderWidth: 1,
    borderColor: Colors.surface,
  },
  infoCardContainer: {
    flexDirection: "row",
    gap: wp("3%")
  },
  infoCard: {
    flex: 1,
    flexDirection: "row",
    gap: wp("3%"),
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.border,
    padding: 16,
    borderRadius: 24,
    backgroundColor: Colors.background,
  },
  infoCardValue: {
    fontSize: wp("6%"),
    fontFamily: "Bold",
  },
  infoCardLabel: {
    fontSize: wp("3.2%"),
    color: Colors.textSecondary,
    fontFamily: "Regular",
    flexShrink: 1,
  },
  infoCardTextContainer: {
    flex: 1,
    minWidth: 0,
  },
  upcomingSection: {
    flex: 1,
    gap: hp("2%"),
    
  },
  upcomingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: wp("2%"),
  },
  upcomingTitle: {
    fontSize: wp("5%"),
    color: Colors.text,
    fontFamily: "Bold",
  },
  seeAllText: {
    fontSize: wp("4%"),
    color: Colors.primary,
    fontFamily: "Medium",
  },
  paymentsList: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: wp("4%"),
    borderRadius: wp("2.5%"),
    borderWidth: 2,
    borderColor: Colors.border,
    gap: hp("2%"),
    marginBottom: hp("3%")
  },
})