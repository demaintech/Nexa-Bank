import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AddMoney = () => {
  const [amount, setAmount] = useState("");

  const copyToClipboard = () => {
    Alert.alert("Copied", "Account number copied to clipboard.");
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          "My Nexa Pay Account Details:\nBank: Nexa Bank\nAccount Number: 8012345678\nName: Alex Williams",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Money</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Bank Transfer Section */}
        <Text style={styles.sectionTitle}>Bank Transfer</Text>
        <View style={styles.accountCard}>
          <View style={styles.accountTop}>
            <View>
              <Text style={styles.bankName}>Nexa Bank</Text>
              <Text style={styles.accountName}>Alex Williams</Text>
            </View>
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons name="bank" size={24} color="#fff" />
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.accountBottom}>
            <View>
              <Text style={styles.accountLabel}>Account Number</Text>
              <Text style={styles.accountNumber}>8012345678</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={copyToClipboard}
              >
                <Ionicons name="copy-outline" size={18} color="#fff" />
                <Text style={styles.actionText}>Copy</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
                <Ionicons name="share-social-outline" size={18} color="#fff" />
                <Text style={styles.actionText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Text style={styles.instruction}>
          Transfer money to the account number above to fund your wallet
          instantly.
        </Text>

        {/* QR Code Section */}
        <View style={styles.qrSection}>
          <View style={styles.qrContainer}>
            <Ionicons name="qr-code" size={150} color="#3A2639" />
          </View>
          <Text style={styles.qrText}>Scan to receive money</Text>
        </View>

        {/* Card Top-up Section */}
        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>
          Top up with Card
        </Text>
        <View style={styles.cardContainer}>
          <Text style={styles.label}>Enter Amount</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.currency}>₦</Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.quickAmounts}>
            {["1000", "2000", "5000", "10000"].map((amt) => (
              <TouchableOpacity
                key={amt}
                style={styles.chip}
                onPress={() => setAmount(amt)}
              >
                <Text style={styles.chipText}>₦{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Fund Wallet</Text>
            <Ionicons name="card-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddMoney;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#3A2639" },
  content: { padding: 20 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3A2639",
    marginBottom: 12,
  },
  accountCard: {
    backgroundColor: "#3A2639",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#3A2639",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  accountTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  bankName: { color: "rgba(255,255,255,0.7)", fontSize: 14, marginBottom: 4 },
  accountName: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 20,
  },
  accountBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  accountLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    marginBottom: 4,
  },
  accountNumber: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  actions: { flexDirection: "row", gap: 10 },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 4,
  },
  actionText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  instruction: { color: "#666", fontSize: 13, marginTop: 12, lineHeight: 18 },
  qrSection: { alignItems: "center", marginTop: 32 },
  qrContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  qrText: { marginTop: 12, color: "#3A2639", fontSize: 14, fontWeight: "600" },
  cardContainer: { backgroundColor: "#F9F9F9", borderRadius: 20, padding: 20 },
  label: { fontSize: 14, color: "#666", marginBottom: 8, fontWeight: "500", marginLeft: 10, },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  currency: {
    fontSize: 18,
    fontWeight: "600",
    color: "#3A2639",
    marginRight: 8,
  },
  input: { flex: 1, fontSize: 20, color: "#3A2639", fontWeight: "600" },
  quickAmounts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  chipText: { color: "#3A2639", fontWeight: "500" },
  payButton: {
    backgroundColor: "#3A2639",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    shadowColor: "#3A2639",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    marginTop: 10,
  },
  payButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
