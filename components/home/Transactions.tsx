import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const transactions = [
  {
    type: "send",
    name: "demaintech",
    amount: 500,
    time: "Thur., 22 July",
  },

  {
    type: "receive",
    name: "demaintech",
    amount: 1000,
    time: "Thur., 22 July",
  },

  {
    type: "send",
    name: "demaintech",
    amount: 500,
    time: "Thur., 22 July",
  },
];

const Transactions = () => {
  return (
    <View style={{ width: "100%",  height: 'auto' }}>
      <View style={{ padding: 14, paddingLeft: 28, marginTop: 40 }}>
        <Text style={{ fontSize: 18, fontWeight: 400 }}>
          Recent Trasactions
        </Text>
      </View>

      <View style={style.transactionsContainer}>
        {transactions.map((trans, idx) => {
          return (
            <View key={idx} style={{ width: "100%" }}>
              {trans.type === "send" && (
                <TouchableOpacity 
                  style={style.transactionContainer}
                  onPress={() => router.push({
                    pathname: '/transactionItme',
                    params: {
                      amount: trans.amount,
                      date: trans.time,
                      type: 'Debit',
                      status: 'Success',
                      name: trans.name,
                      description: `Payment to ${trans.name}`,
                      reference: `REF-${Math.floor(Math.random() * 1000000)}`
                    }
                  })}
                >
                  <View style={style.transactionLeft}>
                    <View style={style.transactionIconContainter}>
                      <Feather name="arrow-up-right" size={20} color="red" />
                    </View>
                    <View>
                      <Text style={style.transactionHeader}>
                        Payment to @bruno...
                      </Text>
                      <Text>Thur, 22 July</Text>
                    </View>
                  </View>

                  <View>
                    <Text style={style.transactionAmount}>-₦{trans.amount.toLocaleString()}</Text>
                  </View>
                </TouchableOpacity>
              )}

              {trans.type === "receive" && (
                <TouchableOpacity 
                  style={style.transactionContainer}
                  onPress={() => router.push({
                    pathname: '/transactionItme',
                    params: {
                      amount: trans.amount,
                      date: trans.time,
                      type: 'Credit',
                      status: 'Success',
                      name: trans.name,
                      description: `Payment from ${trans.name}`,
                      reference: `REF-${Math.floor(Math.random() * 1000000)}`
                    }
                  })}
                >
                  <View style={style.transactionLeft}>
                    <View style={style.receivetransactionIconContainter}>
                      <Feather name="arrow-down-left" size={20} color="green" />
                    </View>
                    <View>
                      <Text style={style.transactionHeader}>
                        @alexwills paid you...
                      </Text>
                      <Text>Thur, 22 July</Text>
                    </View>
                  </View>

                  <View>
                    <Text style={style.receivetransactionAmount}>+₦{trans.amount.toLocaleString()}</Text>
                  </View>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default Transactions;

const style = StyleSheet.create({
  transactionsContainer: {
    width: "95%",
    // backgroundColor: '#EAEEED',
    marginHorizontal: "auto",
    borderRadius: 10,
    paddingBottom: 30,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    padding: 10,
  },

  transactionContainer: {
    width: "100%",
    height: 80,
    backgroundColor: "#F7F9F9",
    borderRadius: 10,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  transactionLeft: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  transactionIconContainter: {
    width: 35,
    height: 35,
    borderRadius: 7,
    backgroundColor: "#FFE5E5",
    justifyContent: "center",
    alignItems: "center",
  },

  receivetransactionIconContainter: {
    width: 35,
    height: 35,
    borderRadius: 7,
    backgroundColor: "#E5FFE5",
    justifyContent: "center",
    alignItems: "center",
  },

  transactionHeader: {
    fontSize: 17,
  },

  transactionAmount: {
    fontSize: 20,
    color: "red",
  },

  receivetransactionAmount: {
    fontSize: 20,
    color: "green",
  },
});
