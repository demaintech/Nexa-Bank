import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Dashboard = () => {
  const [balance, setBalance] = useState("80,000,000.03");
  const [showBalance, setShowBalance] = useState(true);

  return (
    <View style={style.dashboardContainer}>
      <View style={style.dasboardMain}>
        <View style={style.dashboardTop}>
          <View>
            <Text style={style.dashboardTopText}>Total Assets</Text>
          </View>
          <View>
            <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
              <FontAwesome name={showBalance ? "eye" : "eye-slash"} size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Dashboard Balance */}
        <View style={style.dashboardBalance}>
          {showBalance && (
            <View>
              <Text style={style.currency}>₦</Text>
            </View>
          )}
          <View>
            <Text style={style.balance}>{showBalance ? balance : "****"}</Text>
          </View>
        </View>

        {/* Inflow/Outflow */}
        {/* <View style={style.inOut}>
          <View>
            <View>
              <Text style={style.inText}>Total in</Text>
            </View>

            <View style={style.dashboardBalance}>
              <View>
                <Text style={style.inCurrency}>$</Text>
              </View>
              <View>
                <Text style={style.inBalance}>{inflow}</Text>
              </View>
            </View>
          </View>
          <View></View>
        </View> */}

        {/* Money Service */}
        <View style={style.money}>
          <TouchableOpacity onPress={() => router.push('/addMoney')}>
            <View style={style.moneyServiceContainer}>
              <View style={style.moneyServiceIconContainer}>
                <FontAwesome name="plus" size={20} color="white" />
              </View>
              <View>
                <Text style={style.moneyServiceLabel}>Top up</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/nexanTransfer')}>
            <View style={style.moneyServiceContainer}>
              <View style={style.moneyServiceIconContainer}>
                <FontAwesome name="paper-plane" size={20} color="white" />
              </View>
              <View>
                <Text style={style.moneyServiceLabel}>To Nexan</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/(tabs)/pay')}>
            <View style={style.moneyServiceContainer}>
              <View style={style.moneyServiceIconContainer}>
                <FontAwesome name="bank" size={20} color="white" />
              </View>
              <View>
                <Text style={style.moneyServiceLabel}>Other Bank</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/scan')}>
            <View style={style.moneyServiceContainer}>
              <View style={style.moneyServiceIconContainer}>
                <Ionicons name="scan" size={20} color="white" />
              </View>
              <View>
                <Text style={style.moneyServiceLabel}>Scan</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Dashboard;

const style = StyleSheet.create({
  dashboardContainer: {
    width: "90%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    height: 250,
    marginHorizontal: 'auto',
    borderRadius: 10,
    backgroundColor: '#3A2639' /* #EAEEED #F2D9EE */ 
  },

  dasboardMain: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  dashboardTop: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  dashboardTopText: {
    color: "white",
    fontSize: 18,
  },

  dashboardBalance: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  balance: {
    color: "white",
    fontSize: 30,
  },

  currency: {
    color: "white",
    fontSize: 30,
  },

  inOut: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },

  inText: {
    fontSize: 12,
    color: "white",
  },

  inCurrency: {
    color: "white",
    fontSize: 20,
  },

  inBalance: {
    color: "white",
    fontSize: 20,
  },

  /* Send, Receive and shii */

  money: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    marginTop: 35,
  },

  moneyServiceContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  moneyServiceIconContainer: {
    width: 55,
    height: 55,
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  moneyServiceLabel: {
    color: "white",
    fontSize: 14,
  },
});
