import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const services = [
  {
    name: "Airtime",
    icon: "phone",
    path: "/airtimePurchase",
  },

  {
    name: "Data",
    icon: "wifi",
    path: "/dataPurchase",
  },

  {
    name: "Tv",
    icon: "tv",
    path: "/tvSubscription",
  },

  {
    name: "Electricity",
    icon: "bolt",
    path: "/electricitySubscription",
  },

  {
    name: "Betting",
    icon: "soccer-ball-o",
    path: "/betting",
  },

  {
    name: "Referrals",
    icon: "gift",
    path: "/referrals",
  },
];

const Service = () => {
  return (
    <View>
      <View style={{ padding: 14, paddingLeft: 28 }}>
        <Text style={{ fontSize: 18, fontWeight: 400 }}>Quick Actions</Text>
      </View>

      <View style={style.service}>
        {services.map((service, idx) => {
          return (
            <View key={idx}>
              <TouchableOpacity onPress={() => service.path && router.push(service.path as any)}>
                <View style={style.moneyServiceContainer}>
                  <View style={style.moneyServiceIconContainer}>
                    <FontAwesome name={service.icon as any} size={20} color="#3A2C39" />
                  </View>
                  <View>
                    <Text style={style.moneyServiceLabel}>{service.name}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default Service;

const style = StyleSheet.create({
  service: {
    width: "90%",
    marginHorizontal: "auto",
    flexWrap: "wrap",
    flexDirection: 'row',
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 18,
    borderWidth: 1,
    borderColor: "#FFF",
    borderRadius: 10,
    padding: 10,
    
  },

  moneyServiceContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 10
  },

  moneyServiceIconContainer: {
    width: 60,
    height: 60,
    backgroundColor: "#EAEEED",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  moneyServiceLabel: {
    color: "#3A2C39",
    fontSize: 14,
  },
});
